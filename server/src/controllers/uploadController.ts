import { Request, Response } from 'express';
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
