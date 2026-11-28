import { Project, CategoryType, ContactFormData } from '../types';
import { PORTFOLIO_PROJECTS, PORTFOLIO_CATEGORIES, SERVICES, TESTIMONIALS, BRAND } from '../data/portfolioData';

const API_BASE = '/api';

/**
 * Fetch portfolio projects with optional category filter
 */
export async function fetchPortfolio(category?: string): Promise<{
  showreel: any;
  projects: Project[];
}> {
  try {
    const url = new URL(`${window.location.origin}${API_BASE}/portfolio`);
    if (category && category !== 'All Projects') {
      url.searchParams.append('category', category);
    }

    const res = await fetch(url.toString(), {
      headers: { 'Accept': 'application/json' }
    });

    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json = await res.json();
    if (json.success && json.data) {
      return json.data;
    }
    throw new Error('API returned unformatted response');
  } catch (error) {
    console.warn('Backend API unavailable, serving structured offline dataset:', error);
    let projects = PORTFOLIO_PROJECTS;
    if (category && category !== 'All Projects' && category !== 'All') {
      const catNorm = category.toLowerCase().trim();
      projects = PORTFOLIO_PROJECTS.filter(p => {
        const pCat = (p.category || p.primaryCategory || '').toLowerCase().trim();
        if (pCat === catNorm) return true;
        if (catNorm.includes('ai')) return pCat.includes('ai');
        if (catNorm.includes('wedding')) return pCat.includes('wedding');
        if (catNorm.includes('celebration') || catNorm.includes('delivery') || catNorm.includes('birthday')) {
          return pCat.includes('delivery') || pCat.includes('celebration') || pCat.includes('birthday');
        }
        if (catNorm.includes('reels') || catNorm.includes('shorts') || catNorm.includes('instagram')) {
          return pCat.includes('reels') || pCat.includes('shorts') || pCat.includes('instagram');
        }
        if (catNorm.includes('commercial') || catNorm.includes('ugc') || catNorm.includes('brand')) {
          return pCat.includes('commercial') || pCat.includes('ugc') || pCat.includes('brand');
        }
        if (catNorm.includes('producast') || (catNorm.includes('product') && !catNorm.includes('production'))) {
          return pCat.includes('producast') || (pCat.includes('product') && !pCat.includes('production'));
        }
        return false;
      });
    }
    return {
      showreel: PORTFOLIO_PROJECTS[0] || null,
      projects
    };
  }
}

/**
 * Fetch all active categories
 */
export async function fetchCategories(includeEmpty = false): Promise<{ id?: string; name: string; slug: string; projectCount?: number }[]> {
  try {
    const url = includeEmpty ? `${API_BASE}/categories?includeEmpty=true` : `${API_BASE}/categories`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json = await res.json();
    if (json.success && json.data) {
      return json.data;
    }
    throw new Error('Invalid categories response');
  } catch (error) {
    console.warn('Categories API unavailable, falling back to defined categories with cached project counts:', error);
    return PORTFOLIO_CATEGORIES.filter(c => c !== 'All Projects').map((name, i) => {
      const catLower = name.toLowerCase().trim();
      const count = PORTFOLIO_PROJECTS.filter(p => {
        const pCat = (p.category || p.primaryCategory || '').toLowerCase().trim();
        if (pCat === catLower) return true;
        if (catLower.includes('wedding')) return pCat.includes('wedding');
        if (catLower.includes('celebration') || catLower.includes('delivery')) return pCat.includes('celebration') || pCat.includes('delivery');
        if (catLower.includes('reels') || catLower.includes('shorts')) return pCat.includes('reels') || pCat.includes('shorts');
        if (catLower.includes('commercial') || catLower.includes('ugc')) return pCat.includes('commercial') || pCat.includes('ugc');
        if (catLower.includes('ai')) return pCat.includes('ai');
        return false;
      }).length;
      return {
        id: `cat-${i + 1}`,
        name,
        slug: name.toLowerCase().replace(/[^\w\s-]/g, '').replace(/[\s_-]+/g, '-'),
        projectCount: count
      };
    });
  }
}

/**
 * Fetch dynamic site content
 */
export async function fetchSiteContent(): Promise<any> {
  try {
    const res = await fetch(`${API_BASE}/site-content`);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json = await res.json();
    if (json.success && json.data) {
      return json.data;
    }
    throw new Error('Invalid site content response');
  } catch (error) {
    console.warn('Using default site content fallback:', error);
    return {
      hero: {
        title: 'Turning Ideas Into Visual Stories.',
        subtitle: 'Creative Video Editor specializing in cinematic visuals, motion graphics and professional video experiences.',
        showreelUrl: 'https://drive.google.com/file/d/1bvauM1Bhr_51R6n4CBqVDBl3H/preview'
      },
      about: BRAND.role,
      services: SERVICES,
      pricing: SERVICES.flatMap(s => s.packages.map(p => ({ ...p, service: s.title }))),
      testimonials: TESTIMONIALS,
      contact: {
        email: BRAND.email,
        phone: BRAND.phone,
        socials: {
          whatsapp: BRAND.whatsappUrl,
          instagram: BRAND.instagramUrl,
          linkedin: BRAND.linkedinUrl,
          github: BRAND.githubUrl
        }
      }
    };
  }
}

/**
 * Submit client project enquiry
 */
export async function submitEnquiryApi(formData: ContactFormData): Promise<{ success: boolean; message: string; data?: any }> {
  try {
    const payload = {
      name: formData.name,
      email: formData.email,
      project_type: formData.projectType,
      projectType: formData.projectType,
      budget: formData.budget,
      message: formData.message,
      hp_field: formData.hp_field || ''
    };

    const res = await fetch(`${API_BASE}/enquiries`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(json.message || `Server returned ${res.status}`);
    }

    return {
      success: true,
      message: json.message || "Thank you! Your project enquiry has been submitted successfully. I'll get back to you soon.",
      data: json.data
    };
  } catch (error: any) {
    console.error('API enquiry submission error:', error);
    throw error;
  }
}

/**
 * Admin Authentication APIs
 */
export async function adminLoginApi(email: string, password: string): Promise<any> {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Login failed');
  return json;
}

export async function adminLogoutApi(): Promise<void> {
  await fetch(`${API_BASE}/auth/logout`, { method: 'POST' });
}

export async function fetchAdminMeApi(token?: string): Promise<any> {
  const headers: Record<string, string> = {};
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}/auth/me`, { headers });
  if (!res.ok) throw new Error('Not authenticated');
  return res.json();
}

/**
 * Admin Enquiries API
 */
export async function fetchAdminEnquiriesApi(token?: string, status?: string): Promise<any> {
  const headers: Record<string, string> = {};
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const url = new URL(`${window.location.origin}${API_BASE}/admin/enquiries`);
  if (status && status !== 'all') url.searchParams.append('status', status);

  const res = await fetch(url.toString(), { headers });
  if (!res.ok) throw new Error('Failed to fetch inquiries');
  return res.json();
}

export async function updateAdminEnquiryStatusApi(id: string, status: string, notes?: string, token?: string): Promise<any> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}/admin/enquiries/${id}`, {
    method: 'PATCH',
    headers,
    body: JSON.stringify({ status, admin_notes: notes })
  });
  if (!res.ok) throw new Error('Failed to update inquiry status');
  return res.json();
}

export async function deleteAdminEnquiryApi(id: string, token?: string): Promise<any> {
  const headers: Record<string, string> = {};
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}/admin/enquiries/${id}`, {
    method: 'DELETE',
    headers
  });
  if (!res.ok) throw new Error('Failed to delete inquiry');
  return res.json();
}

/**
 * Admin Projects API
 */
export async function fetchAdminProjectsApi(token?: string): Promise<any[]> {
  const headers: Record<string, string> = {};
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}/admin/projects`, { headers });
  if (!res.ok) throw new Error('Failed to fetch admin projects');
  const json = await res.json();
  return json.data || [];
}

export async function createAdminProjectApi(projectData: any, token?: string): Promise<any> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}/admin/projects`, {
    method: 'POST',
    headers,
    body: JSON.stringify(projectData)
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to create project');
  return json;
}

export async function updateAdminProjectApi(id: string, projectData: any, token?: string): Promise<any> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}/admin/projects/${id}`, {
    method: 'PUT',
    headers,
    body: JSON.stringify(projectData)
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to update project');
  return json;
}

export async function deleteAdminProjectApi(id: string, token?: string): Promise<any> {
  const headers: Record<string, string> = {};
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}/admin/projects/${id}`, {
    method: 'DELETE',
    headers
  });
  if (!res.ok) throw new Error('Failed to delete project');
  return res.json();
}

/**
 * Admin Categories API
 */
export async function createAdminCategoryApi(categoryData: any, token?: string): Promise<any> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}/admin/categories`, {
    method: 'POST',
    headers,
    body: JSON.stringify(categoryData)
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to create category');
  return json;
}

export async function updateAdminCategoryApi(id: string, categoryData: any, token?: string): Promise<any> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}/admin/categories/${id}`, {
    method: 'PUT',
    headers,
    body: JSON.stringify(categoryData)
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to update category');
  return json;
}

export async function deleteAdminCategoryApi(id: string, token?: string): Promise<any> {
  const headers: Record<string, string> = {};
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}/admin/categories/${id}`, {
    method: 'DELETE',
    headers
  });
  if (!res.ok) throw new Error('Failed to delete category');
  return res.json();
}

/**
 * Admin Site Content API
 */
export async function updateAdminSiteContentApi(siteData: any, token?: string): Promise<any> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}/admin/site-content`, {
    method: 'PUT',
    headers,
    body: JSON.stringify(siteData)
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to update site content');
  return json;
}

/**
 * Admin Upload API (Media upload for video or thumbnail)
 */
export async function uploadMediaApi(file: File, token?: string): Promise<{ url: string; fileName: string; size: number }> {
  const formData = new FormData();
  formData.append('file', file);

  const headers: Record<string, string> = {};
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}/admin/upload`, {
    method: 'POST',
    headers,
    body: formData
  });

  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Media upload failed');
  return json.data;
}

/**
 * Admin Upload with live progress tracking (for large video files up to 500MB)
 */
export function uploadMediaWithProgressApi(
  file: File,
  onProgress: (percent: number) => void,
  token?: string
): Promise<{ url: string; fileName: string; size: number }> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    const formData = new FormData();
    formData.append('file', file);

    xhr.upload.addEventListener('progress', (e) => {
      if (e.lengthComputable) {
        const percent = Math.round((e.loaded / e.total) * 100);
        onProgress(percent);
      }
    });

    xhr.addEventListener('load', () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const res = JSON.parse(xhr.responseText);
          if (res.success && res.data) {
            resolve(res.data);
          } else {
            reject(new Error(res.message || 'Upload failed'));
          }
        } catch {
          reject(new Error('Invalid server response during upload'));
        }
      } else {
        try {
          const res = JSON.parse(xhr.responseText);
          reject(new Error(res.message || `Upload failed with status ${xhr.status}`));
        } catch {
          reject(new Error(`Upload failed with status ${xhr.status}`));
        }
      }
    });

    xhr.addEventListener('error', () => {
      reject(new Error('Network error during upload'));
    });

    xhr.open('POST', `${API_BASE}/admin/upload`);
    if (token) {
      xhr.setRequestHeader('Authorization', `Bearer ${token}`);
    }
    xhr.send(formData);
  });
}

/**
 * Admin Storage Status & Capacity API
 */
export async function fetchStorageStatusApi(token?: string): Promise<{
  totalUsedMB: number;
  totalUsedGB: number;
  maxCapacityMB: number;
  maxCapacityGB: number;
  percentUsed: number;
  isWarning: boolean;
  maxFileLimitMB: number;
  videoCount: number;
  thumbnailCount: number;
  totalFiles: number;
}> {
  const headers: Record<string, string> = {};
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${API_BASE}/admin/storage-status`, { headers });
  const json = await res.json();
  if (!res.ok || !json.success) throw new Error(json.message || 'Failed to fetch storage status');
  return json.data;
}
