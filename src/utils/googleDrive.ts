/**
 * Google Drive Video URL Parser & Embed Helper
 * Supports all standard Google Drive video sharing formats
 */

export function extractGoogleDriveId(urlOrId: string): string | null {
  if (!urlOrId) return null;
  const trimmed = urlOrId.trim();

  // Pattern 1: /file/d/FILE_ID
  const matchFileD = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (matchFileD && matchFileD[1]) return matchFileD[1];

  // Pattern 2: id=FILE_ID or ?id=FILE_ID
  const matchIdParam = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (matchIdParam && matchIdParam[1]) return matchIdParam[1];

  // Pattern 3: Bare File ID (typically 25 to 50 alphanumeric characters)
  if (/^[a-zA-Z0-9_-]{25,}$/.test(trimmed)) {
    return trimmed;
  }

  return null;
}

export function getGoogleDriveEmbedUrl(urlOrId: string): string | null {
  const fileId = extractGoogleDriveId(urlOrId);
  if (!fileId) return null;
  return `https://drive.google.com/file/d/${fileId}/preview`;
}

export function getGoogleDriveDirectViewUrl(urlOrId: string): string | null {
  const fileId = extractGoogleDriveId(urlOrId);
  if (!fileId) return null;
  return `https://drive.google.com/file/d/${fileId}/view`;
}

export function getGoogleDriveThumbnailUrl(urlOrId: string): string | null {
  const fileId = extractGoogleDriveId(urlOrId);
  if (!fileId) return null;
  return `https://drive.google.com/thumbnail?id=${fileId}&sz=w1280`;
}
