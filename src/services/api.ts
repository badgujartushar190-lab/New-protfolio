import { Project, CategoryType, ContactFormData } from '../types';
import { PORTFOLIO_PROJECTS, SERVICES, TESTIMONIALS, BRAND } from '../data/portfolioData';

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
    if (category && category !== 'All Projects') {
      projects = PORTFOLIO_PROJECTS.filter(p => p.category === category || p.primaryCategory === category);
    }
    return {
      showreel: PORTFOLIO_PROJECTS[0],
      projects
    };
  }
}

/**
 * Fetch all active categories
 */
export async function fetchCategories(): Promise<{ id?: string; name: string; slug: string; projectCount?: number }[]> {
  try {
    const res = await fetch(`${API_BASE}/categories`);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json = await res.json();
    if (json.success && json.data) {
      return json.data;
    }
    throw new Error('Invalid categories response');
  } catch (error) {
    console.warn('Using default categories fallback:', error);
    return [
      { id: 'cat-1', name: 'Cinematic Reels', slug: 'cinematic-reels', projectCount: 5 },
      { id: 'cat-2', name: 'Promotional Videos', slug: 'promotional-videos', projectCount: 6 },
      { id: 'cat-3', name: 'Wedding Films', slug: 'wedding-films', projectCount: 5 },
      { id: 'cat-4', name: 'Motion Graphics', slug: 'motion-graphics', projectCount: 4 },
      { id: 'cat-5', name: 'Social Media Videos', slug: 'social-media-videos', projectCount: 2 },
      { id: 'cat-6', name: 'After Effects Projects', slug: 'after-effects-projects', projectCount: 2 },
      { id: 'cat-7', name: 'Video Editing Showreel', slug: 'video-editing-showreel', projectCount: 1 },
      { id: 'cat-8', name: 'Web Development', slug: 'web-development', projectCount: 3 }
    ];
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
export async function submitEnquiryApi(formData: ContactFormData): Promise<{ success: boolean; message: string }> {
  try {
    const res = await fetch(`${API_BASE}/enquiries`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(formData)
    });

    const json = await res.json();
    if (!res.ok) {
      throw new Error(json.message || `Server returned ${res.status}`);
    }

    return {
      success: true,
      message: json.message || 'Enquiry submitted successfully'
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
export async function uploadMediaApi(file: File, token?: string): Promise<{ url: string; fileName: string }> {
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
