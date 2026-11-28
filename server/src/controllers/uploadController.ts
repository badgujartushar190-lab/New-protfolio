import { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { processUploadedFile } from '../services/storageService';

/**
 * Admin: POST /api/admin/upload
 * Accepts multipart/form-data with file field 'file' or 'media'
 */
export async function uploadMedia(req: Request, res: Response) {
  try {
    const file = req.file;

    if (!file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded. Please provide a video or image file in form-data field "file".'
      });
    }

    const result = await processUploadedFile(file);

    return res.status(201).json({
      success: true,
      message: 'Media uploaded successfully',
      data: {
        url: result.url,
        fileName: result.originalName,
        size: result.size,
        mimeType: file.mimetype
      }
    });
  } catch (error: any) {
    console.error('Upload media error:', error);
    return res.status(500).json({
      success: false,
      message: 'File upload processing failed',
      error: error.message
    });
  }
}

/**
 * Admin: GET /api/admin/storage-status
 * Returns current disk space usage, file counts, and limit warnings
 */
export async function getStorageStatus(req: Request, res: Response) {
  try {
    const uploadsDir = path.resolve(process.cwd(), 'uploads');
    const videosDir = path.join(uploadsDir, 'videos');
    const thumbnailsDir = path.join(uploadsDir, 'thumbnails');

    let totalSizeBytes = 0;
    let videoCount = 0;
    let thumbnailCount = 0;

    if (fs.existsSync(videosDir)) {
      const videoFiles = fs.readdirSync(videosDir);
      for (const file of videoFiles) {
        try {
          const stat = fs.statSync(path.join(videosDir, file));
          if (stat.isFile()) {
            totalSizeBytes += stat.size;
            videoCount++;
          }
        } catch {}
      }
    }

    if (fs.existsSync(thumbnailsDir)) {
      const thumbFiles = fs.readdirSync(thumbnailsDir);
      for (const file of thumbFiles) {
        try {
          const stat = fs.statSync(path.join(thumbnailsDir, file));
          if (stat.isFile()) {
            totalSizeBytes += stat.size;
            thumbnailCount++;
          }
        } catch {}
      }
    }

    const totalUsedMB = +(totalSizeBytes / (1024 * 1024)).toFixed(2);
    const maxCapacityMB = 10 * 1024; // 10 GB limit for local direct video storage
    const percentUsed = Math.min(100, +((totalUsedMB / maxCapacityMB) * 100).toFixed(1));
    const isWarning = percentUsed >= 80;

    return res.json({
      success: true,
      data: {
        totalUsedMB,
        totalUsedGB: +(totalUsedMB / 1024).toFixed(2),
        maxCapacityMB,
        maxCapacityGB: +(maxCapacityMB / 1024).toFixed(1),
        percentUsed,
        isWarning,
        maxFileLimitMB: 500,
        videoCount,
        thumbnailCount,
        totalFiles: videoCount + thumbnailCount
      }
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
}
