import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ShieldCheck, LogOut, ExternalLink, Plus, Search, Filter,
  Trash2, Edit, CheckCircle2, AlertCircle, RefreshCw, Upload,
  Film, Sparkles, FolderKanban, Inbox, Settings, Play, Eye,
  ArrowUpRight, Star, Clock, Check, MessageSquare, HardDrive,
  Cloud, Video, FileVideo, Image as ImageIcon, AlertTriangle,
  Heart, PartyPopper, Smartphone, Target, Mic, Bot, Sliders,
  X, Layers, EyeOff, Maximize2
} from 'lucide-react';
import {
  fetchAdminMeApi, adminLogoutApi, fetchPortfolio, fetchCategories,
  fetchAdminEnquiriesApi, updateAdminEnquiryStatusApi, deleteAdminEnquiryApi,
  createAdminProjectApi, updateAdminProjectApi, deleteAdminProjectApi,
  createAdminCategoryApi, updateAdminCategoryApi, deleteAdminCategoryApi,
  fetchSiteContent, updateAdminSiteContentApi, uploadMediaApi,
  uploadMediaWithProgressApi, fetchStorageStatusApi
} from '../../services/api';
import { Project } from '../../types';
import { extractGoogleDriveId, getGoogleDriveEmbedUrl, getGoogleDriveThumbnailUrl } from '../../utils/googleDrive';
import { BackgroundOrbs } from '../../components/layout/BackgroundOrbs';
import { LiquidGlassCard } from '../../components/ui/LiquidGlassCard';
import { LiquidBadge } from '../../components/ui/LiquidBadge';
import { LiquidButton } from '../../components/ui/LiquidButton';
import { BRAND } from '../../data/portfolioData';

export const AdminDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('tusha_admin_token'));
  const [adminUser, setAdminUser] = useState<any>(null);
  const [isVerifying, setIsVerifying] = useState(true);

  // Active Tab
  const [activeTab, setActiveTab] = useState<'overview' | 'projects' | 'categories' | 'enquiries' | 'site-settings' | 'upload'>('overview');

  // Data states
  const [projects, setProjects] = useState<Project[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [siteSettings, setSiteSettings] = useState<any>(null);
  const [isLoadingData, setIsLoadingData] = useState(false);

  // 6 Portfolio Management Categories Constant
  const PORTFOLIO_MANAGEMENT_CATEGORIES = useMemo(() => [
    'Wedding & Event Films',
    'Delivery & Celebration Videos',
    'Instagram Reels & Shorts',
    'Commercial & Brand Ads (UGC)',
    'Producast Video Editing',
    'AI Video Production',
  ], []);

  // Search & Filters in Portfolio Management
  const [projectSearch, setProjectSearch] = useState('');
  const [projectCategoryFilter, setProjectCategoryFilter] = useState('All');
  const [projectStorageFilter, setProjectStorageFilter] = useState<'all' | 'local' | 'drive'>('all');
  const [projectStatusFilter, setProjectStatusFilter] = useState<'all' | 'published' | 'draft'>('all');

  // Storage Capacity Status
  const [storageStatus, setStorageStatus] = useState<{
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
  } | null>(null);

  // Direct Video Upload Modal State
  const [isDirectUploadModalOpen, setIsDirectUploadModalOpen] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [selectedVideoFile, setSelectedVideoFile] = useState<File | null>(null);
  const [videoPreviewUrl, setVideoPreviewUrl] = useState<string | null>(null);
  const [generatedThumbnailBlob, setGeneratedThumbnailBlob] = useState<Blob | null>(null);
  const [generatedThumbnailUrl, setGeneratedThumbnailUrl] = useState<string | null>(null);
  const [customThumbnailFile, setCustomThumbnailFile] = useState<File | null>(null);
  const [customThumbnailPreview, setCustomThumbnailPreview] = useState<string | null>(null);
  const [useCustomThumbnail, setUseCustomThumbnail] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadPhaseText, setUploadPhaseText] = useState('');
  const [isUploadingDirectVideo, setIsUploadingDirectVideo] = useState(false);
  const [detectedVideoInfo, setDetectedVideoInfo] = useState<{
    width: number;
    height: number;
    durationFormatted: string;
    detectedRatio: string;
    detectedResolution: string;
  } | null>(null);

  const [directForm, setDirectForm] = useState({
    title: '',
    description: '',
    category: 'Wedding & Event Films',
    aspect_ratio: '16:9',
    resolution: '4K UHD',
    fps: '60 FPS',
    duration: '1:00',
    tools_used: 'Premiere Pro, DaVinci Resolve',
    status: 'published' as 'published' | 'draft',
    is_featured: false
  });

  // In-Dashboard Video Preview Player Modal
  const [previewModalProject, setPreviewModalProject] = useState<Project | null>(null);

  // Enquiries filter
  const [enquiryStatusFilter, setEnquiryStatusFilter] = useState('all');

  // Project Modal State (Add / Edit)
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [projectForm, setProjectForm] = useState({
    title: '',
    category_id: '',
    description: '',
    client_name: '',
    duration: '1:00',
    video_url: '',
    thumbnail_url: '',
    tools_used: 'Premiere Pro, After Effects',
    is_featured: false,
    resolution: '4K UHD',
    fps: '60 FPS',
    aspect_ratio: '16:9'
  });
  const [projectSaving, setProjectSaving] = useState(false);
  const [isCustomCategory, setIsCustomCategory] = useState(false);
  const [showDrivePreview, setShowDrivePreview] = useState(true);

  const detectedDriveId = useMemo(() => {
    return extractGoogleDriveId(projectForm.video_url);
  }, [projectForm.video_url]);

  // Category Modal State (Add / Edit)
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<any | null>(null);
  const [categoryForm, setCategoryForm] = useState({ name: '', slug: '', sort_order: 1 });
  const [categorySaving, setCategorySaving] = useState(false);

  // Media Upload State
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState('');

  // Site Settings Form
  const [siteForm, setSiteForm] = useState({
    hero_title: '',
    hero_subtitle: '',
    showreel_url: '',
    about_text: '',
    contact_email: '',
    contact_phone: ''
  });
  const [siteSaving, setSiteSaving] = useState(false);
  const [siteSaveSuccess, setSiteSaveSuccess] = useState(false);

  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // 1. Verify Authentication Session
  useEffect(() => {
    if (!token) {
      navigate('/admin/login', { replace: true });
      return;
    }

    fetchAdminMeApi(token)
      .then(res => {
        if (res.success && res.admin) {
          setAdminUser(res.admin);
        } else {
          throw new Error('Invalid session');
        }
      })
      .catch(() => {
        localStorage.removeItem('tusha_admin_token');
        navigate('/admin/login', { replace: true });
      })
      .finally(() => {
        setIsVerifying(false);
      });
  }, [token, navigate]);

  // 2. Load Dashboard Datasets
  const refreshAllData = async () => {
    if (!token) return;
    setIsLoadingData(true);
    try {
      const [portRes, catRes, enqRes, siteRes, storageRes] = await Promise.all([
        fetchPortfolio(),
        fetchCategories(true),
        fetchAdminEnquiriesApi(token),
        fetchSiteContent(),
        fetchStorageStatusApi(token).catch(() => null)
      ]);

      if (portRes && portRes.projects) setProjects(portRes.projects);
      if (catRes) setCategories(catRes);
      if (enqRes && enqRes.data) setEnquiries(enqRes.data);
      if (storageRes) setStorageStatus(storageRes);
      if (siteRes) {
        setSiteSettings(siteRes);
        setSiteForm({
          hero_title: siteRes.hero?.title || '',
          hero_subtitle: siteRes.hero?.subtitle || '',
          showreel_url: siteRes.hero?.showreelUrl || '',
          about_text: siteRes.about || '',
          contact_email: siteRes.contact?.email || BRAND.email,
          contact_phone: siteRes.contact?.phone || BRAND.phone
        });
      }
    } catch (err) {
      console.error('Error refreshing dashboard data:', err);
    } finally {
      setIsLoadingData(false);
    }
  };

  useEffect(() => {
    if (!isVerifying && adminUser) {
      refreshAllData();
    }
  }, [isVerifying, adminUser]);

  // Handle Logout
  const handleLogout = async () => {
    await adminLogoutApi();
    localStorage.removeItem('tusha_admin_token');
    navigate('/admin/login', { replace: true });
  };

  // Category Icon Helper
  const getCategoryIcon = (categoryName: string) => {
    switch (categoryName) {
      case 'Wedding & Event Films':
        return <Heart className="w-4 h-4 text-rose-500 fill-rose-500/20" />;
      case 'Delivery & Celebration Videos':
        return <PartyPopper className="w-4 h-4 text-amber-500" />;
      case 'Instagram Reels & Shorts':
        return <Smartphone className="w-4 h-4 text-royalViolet" />;
      case 'Commercial & Brand Ads (UGC)':
        return <Target className="w-4 h-4 text-electricBlue" />;
      case 'Producast Video Editing':
        return <Mic className="w-4 h-4 text-emerald-500" />;
      case 'AI Video Production':
        return <Bot className="w-4 h-4 text-fuchsia-500" />;
      default:
        return <Film className="w-4 h-4 text-royalViolet" />;
    }
  };

  // KPIs & Counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      'Wedding & Event Films': 0,
      'Delivery & Celebration Videos': 0,
      'Instagram Reels & Shorts': 0,
      'Commercial & Brand Ads (UGC)': 0,
      'Producast Video Editing': 0,
      'AI Video Production': 0,
    };
    projects.forEach(p => {
      const cat = p.category || p.primaryCategory;
      if (counts[cat] !== undefined) {
        counts[cat]++;
      } else {
        const found = PORTFOLIO_MANAGEMENT_CATEGORIES.find(c =>
          c.toLowerCase() === cat?.toLowerCase() ||
          cat?.toLowerCase().includes(c.toLowerCase().split(' ')[0])
        );
        if (found) counts[found]++;
      }
    });
    return counts;
  }, [projects, PORTFOLIO_MANAGEMENT_CATEGORIES]);

  const videoProjectsCount = useMemo(() => {
    return projects.filter(p => p.category !== 'Web Development').length;
  }, [projects]);

  const webProjectsCount = useMemo(() => {
    return projects.filter(p => p.category === 'Web Development').length;
  }, [projects]);

  const unreadEnquiriesCount = useMemo(() => {
    return enquiries.filter(e => e.status === 'new').length;
  }, [enquiries]);

  // Filtered Projects for Portfolio Management
  const filteredProjects = useMemo(() => {
    return projects.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(projectSearch.toLowerCase()) ||
        p.description.toLowerCase().includes(projectSearch.toLowerCase()) ||
        p.tools.some(t => t.toLowerCase().includes(projectSearch.toLowerCase())) ||
        (p.tags && p.tags.some(tg => tg.toLowerCase().includes(projectSearch.toLowerCase())));

      const matchesCat = projectCategoryFilter === 'All' ||
        p.category === projectCategoryFilter ||
        p.primaryCategory === projectCategoryFilter;

      // Storage filter: Direct local upload vs Google Drive synced
      const isDirect = p.source === 'direct-upload' || p.storageType === 'local' || (p.videoUrl && p.videoUrl.startsWith('/uploads'));
      const isDrive = !isDirect;
      const matchesStorage = projectStorageFilter === 'all' ||
        (projectStorageFilter === 'local' && isDirect) ||
        (projectStorageFilter === 'drive' && isDrive);

      // Status filter: Published vs Draft
      const isDraft = (p.tags && p.tags.includes('draft')) || p.status === 'draft';
      const matchesStatus = projectStatusFilter === 'all' ||
        (projectStatusFilter === 'draft' && isDraft) ||
        (projectStatusFilter === 'published' && !isDraft);

      return matchesSearch && matchesCat && matchesStorage && matchesStatus;
    });
  }, [projects, projectSearch, projectCategoryFilter, projectStorageFilter, projectStatusFilter]);

  // Filtered Enquiries
  const filteredEnquiries = useMemo(() => {
    if (enquiryStatusFilter === 'all') return enquiries;
    return enquiries.filter(e => e.status === enquiryStatusFilter);
  }, [enquiries, enquiryStatusFilter]);

  // --- Direct Video File Selection & Automatic Processing ---
  const handleVideoFileSelect = (file: File) => {
    if (!file) return;

    // Check size limit: 500 MB
    if (file.size > 500 * 1024 * 1024) {
      alert(`The selected file (${(file.size / (1024 * 1024)).toFixed(1)} MB) exceeds the 500 MB limit. Please select a smaller video file.`);
      return;
    }

    const validExtensions = ['mp4', 'webm', 'mov'];
    const fileExt = file.name.split('.').pop()?.toLowerCase() || '';
    const isVideoMime = file.type.startsWith('video/') || validExtensions.includes(fileExt);

    if (!isVideoMime) {
      alert('Please select a valid video file (MP4, WebM, or MOV).');
      return;
    }

    setSelectedVideoFile(file);
    const objUrl = URL.createObjectURL(file);
    setVideoPreviewUrl(objUrl);

    // Auto-fill project title if empty
    const cleanTitle = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]/g, ' ');
    setDirectForm(prev => ({
      ...prev,
      title: prev.title.trim() === '' ? cleanTitle : prev.title
    }));

    // In-browser HTML5 video metadata extraction & thumbnail capture
    const tempVideo = document.createElement('video');
    tempVideo.preload = 'metadata';
    tempVideo.src = objUrl;
    tempVideo.muted = true;
    tempVideo.playsInline = true;

    tempVideo.onloadedmetadata = () => {
      const width = tempVideo.videoWidth || 1920;
      const height = tempVideo.videoHeight || 1080;
      const durSec = tempVideo.duration || 0;
      const mins = Math.floor(durSec / 60);
      const secs = Math.floor(durSec % 60);
      const durationFormatted = `${mins}:${secs < 10 ? '0' : ''}${secs}`;

      // Aspect Ratio Identification: 9:16, 16:9, 1:1, 4:5, 2.39:1
      const ratio = width / height;
      let detectedRatio = '16:9';
      if (ratio <= 0.65) {
        detectedRatio = '9:16';
      } else if (ratio > 0.65 && ratio <= 0.85) {
        detectedRatio = '4:5';
      } else if (ratio > 0.85 && ratio <= 1.15) {
        detectedRatio = '1:1';
      } else if (ratio > 1.15 && ratio <= 1.85) {
        detectedRatio = '16:9';
      } else if (ratio > 1.85) {
        detectedRatio = '2.39:1';
      }

      // Resolution Identification
      let detectedResolution = '1080p FHD';
      if (width >= 3840 || height >= 2160) {
        detectedResolution = '4K UHD';
      } else if (width >= 2560 || height >= 1440) {
        detectedResolution = '1440p QHD';
      } else if (width >= 1920 || height >= 1080) {
        detectedResolution = '1080p FHD';
      } else if (width >= 1280 || height >= 720) {
        detectedResolution = '720p HD';
      }

      setDetectedVideoInfo({
        width,
        height,
        durationFormatted,
        detectedRatio,
        detectedResolution
      });

      setDirectForm(prev => ({
        ...prev,
        aspect_ratio: detectedRatio,
        resolution: detectedResolution,
        duration: durationFormatted
      }));

      // Seek to 1s to capture frame thumbnail
      tempVideo.currentTime = Math.min(1.0, durSec > 0 ? durSec / 2 : 0);
    };

    tempVideo.onseeked = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = tempVideo.videoWidth || 1280;
        canvas.height = tempVideo.videoHeight || 720;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(tempVideo, 0, 0, canvas.width, canvas.height);
          canvas.toBlob(blob => {
            if (blob) {
              setGeneratedThumbnailBlob(blob);
              const thumbUrl = URL.createObjectURL(blob);
              setGeneratedThumbnailUrl(thumbUrl);
            }
          }, 'image/jpeg', 0.9);
        }
      } catch (err) {
        console.warn('Canvas frame capture failed:', err);
      }
    };
  };

  // --- Submit Direct Video Upload ---
  const handleSubmitDirectUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    if (!selectedVideoFile) {
      alert('Please select or drop a video file first.');
      return;
    }
    if (!directForm.title.trim()) {
      alert('Please provide a project title.');
      return;
    }

    setIsUploadingDirectVideo(true);
    setUploadProgress(0);

    try {
      // Step 1: Upload Thumbnail
      setUploadPhaseText('Uploading thumbnail poster...');
      let finalThumbnailUrl = '';

      if (useCustomThumbnail && customThumbnailFile) {
        const thumbRes = await uploadMediaApi(customThumbnailFile, token);
        finalThumbnailUrl = thumbRes.url;
      } else if (generatedThumbnailBlob) {
        const cleanName = directForm.title.toLowerCase().replace(/[^\w-]/g, '_');
        const posterFile = new File([generatedThumbnailBlob], `${cleanName}_poster.jpg`, { type: 'image/jpeg' });
        const thumbRes = await uploadMediaApi(posterFile, token);
        finalThumbnailUrl = thumbRes.url;
      } else {
        finalThumbnailUrl = '/uploads/thumbnails/default_poster.jpg';
      }

      // Step 2: Upload Video File with Live Progress Tracker
      setUploadPhaseText('Streaming video file to server...');
      const videoUploadRes = await uploadMediaWithProgressApi(
        selectedVideoFile,
        (percent) => {
          setUploadProgress(percent);
          setUploadPhaseText(`Uploading video file: ${percent}%`);
        },
        token
      );

      // Step 3: Create Project in Database
      setUploadPhaseText('Saving project metadata...');
      const isDraft = directForm.status === 'draft';
      const tagsList = [
        directForm.category,
        directForm.aspect_ratio,
        isDraft ? 'draft' : 'published',
        'direct-upload'
      ];

      await createAdminProjectApi({
        title: directForm.title,
        category_id: directForm.category,
        description: directForm.description || `Cinematic video project edited in ${directForm.tools_used}`,
        video_url: videoUploadRes.url,
        thumbnail_url: finalThumbnailUrl,
        aspect_ratio: directForm.aspect_ratio,
        resolution: directForm.resolution,
        fps: directForm.fps,
        duration: directForm.duration,
        tools_used: directForm.tools_used,
        is_featured: directForm.is_featured,
        tags: JSON.stringify(tagsList)
      }, token);

      showToast(`Video "${directForm.title}" uploaded & saved to ${directForm.category}!`);
      setIsDirectUploadModalOpen(false);

      // Reset form
      setSelectedVideoFile(null);
      setVideoPreviewUrl(null);
      setGeneratedThumbnailBlob(null);
      setGeneratedThumbnailUrl(null);
      setCustomThumbnailFile(null);
      setCustomThumbnailPreview(null);
      setUploadProgress(0);
      setDirectForm({
        title: '',
        description: '',
        category: 'Wedding & Event Films',
        aspect_ratio: '16:9',
        resolution: '4K UHD',
        fps: '60 FPS',
        duration: '1:00',
        tools_used: 'Premiere Pro, DaVinci Resolve',
        status: 'published',
        is_featured: false
      });

      refreshAllData();
    } catch (err: any) {
      alert(err.message || 'Error uploading video');
    } finally {
      setIsUploadingDirectVideo(false);
      setUploadPhaseText('');
    }
  };

  // --- Toggle Project Status (Published / Draft) ---
  const handleToggleStatus = async (proj: Project) => {
    if (!token) return;
    try {
      const currentTags = proj.tags || [];
      const isCurrentlyDraft = currentTags.includes('draft') || proj.status === 'draft';
      const updatedTags = isCurrentlyDraft
        ? currentTags.filter(t => t !== 'draft').concat('published')
        : currentTags.filter(t => t !== 'published').concat('draft');

      await updateAdminProjectApi(String(proj.id), {
        tags: JSON.stringify(updatedTags)
      }, token);

      showToast(`Status updated to ${isCurrentlyDraft ? 'Published' : 'Draft'} for "${proj.title}"`);
      refreshAllData();
    } catch (err: any) {
      alert(err.message || 'Error updating status');
    }
  };

  // --- Project CRUD Handlers ---
  const handleOpenAddProject = () => {
    setEditingProject(null);
    setIsCustomCategory(categories.length === 0);
    setProjectForm({
      title: '',
      category_id: categories[0]?.id || categories[0]?.name || '',
      description: '',
      client_name: '',
      duration: '1:00',
      video_url: '',
      thumbnail_url: '',
      tools_used: 'Premiere Pro, After Effects',
      is_featured: false,
      resolution: '4K UHD',
      fps: '60 FPS',
      aspect_ratio: '16:9'
    });
    setIsProjectModalOpen(true);
  };

  const handleOpenEditProject = (proj: Project) => {
    setEditingProject(proj);
    const cat = categories.find(c => c.name === proj.category);
    setIsCustomCategory(false);
    setProjectForm({
      title: proj.title,
      category_id: (proj as any).categoryId || cat?.id || proj.category || '',
      description: proj.description,
      client_name: proj.client || '',
      duration: proj.duration || '1:00',
      video_url: proj.videoUrl || (proj.fileIds && proj.fileIds[0] ? `https://drive.google.com/file/d/${proj.fileIds[0]}/view` : ''),
      thumbnail_url: proj.thumbnail,
      tools_used: proj.tools.join(', '),
      is_featured: !!proj.featured,
      resolution: proj.resolution || '4K UHD',
      fps: proj.fps || '60 FPS',
      aspect_ratio: proj.aspectRatio || '16:9'
    });
    setIsProjectModalOpen(true);
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setProjectSaving(true);
    try {
      if (editingProject) {
        await updateAdminProjectApi(String(editingProject.id), projectForm, token);
        showToast(`Project "${projectForm.title}" updated successfully!`);
      } else {
        await createAdminProjectApi(projectForm, token);
        showToast(`Project "${projectForm.title}" published to live database!`);
      }
      setIsProjectModalOpen(false);
      refreshAllData();
    } catch (err: any) {
      alert(err.message || 'Error saving project');
    } finally {
      setProjectSaving(false);
    }
  };

  const handleDeleteProject = async (id: string, title: string, isLocal?: boolean) => {
    const confirmMessage = isLocal
      ? `Are you sure you want to delete "${title}"?\n\n💾 NOTE: This will permanently remove the project from the portfolio and delete the video file from your local storage to free up space.`
      : `Are you sure you want to delete "${title}"?\n\n🛡️ NOTE: This only removes the project from your website portfolio database. Your original Google Drive video file remains completely safe and untouched.`;

    if (!token || !window.confirm(confirmMessage)) return;
    try {
      await deleteAdminProjectApi(id, token);
      showToast(isLocal ? `Project "${title}" deleted and local disk storage freed.` : `Project "${title}" removed from website.`);
      refreshAllData();
    } catch (err: any) {
      alert(err.message || 'Error deleting project');
    }
  };

  const handleToggleFeatured = async (proj: Project) => {
    if (!token) return;
    try {
      await updateAdminProjectApi(String(proj.id), { is_featured: !proj.featured }, token);
      showToast(`Featured status toggled for "${proj.title}"`);
      refreshAllData();
    } catch (err: any) {
      console.error(err);
    }
  };

  // --- Category CRUD Handlers ---
  const handleOpenAddCategory = () => {
    setEditingCategory(null);
    setCategoryForm({ name: '', slug: '', sort_order: categories.length + 1 });
    setIsCategoryModalOpen(true);
  };

  const handleOpenEditCategory = (cat: any) => {
    setEditingCategory(cat);
    setCategoryForm({ name: cat.name, slug: cat.slug, sort_order: cat.sortOrder || cat.sort_order || 1 });
    setIsCategoryModalOpen(true);
  };

  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setCategorySaving(true);
    try {
      if (editingCategory) {
        await updateAdminCategoryApi(editingCategory.id, categoryForm, token);
        showToast(`Category "${categoryForm.name}" updated!`);
      } else {
        await createAdminCategoryApi(categoryForm, token);
        showToast(`Category "${categoryForm.name}" created!`);
      }
      setIsCategoryModalOpen(false);
      refreshAllData();
    } catch (err: any) {
      alert(err.message || 'Error saving category');
    } finally {
      setCategorySaving(false);
    }
  };

  const handleDeleteCategory = async (cat: any) => {
    if (!token || !window.confirm(`Delete category "${cat.name}"?`)) return;
    try {
      await deleteAdminCategoryApi(cat.id, token);
      showToast(`Category "${cat.name}" deleted.`);
      refreshAllData();
    } catch (err: any) {
      alert(err.message || 'Error deleting category');
    }
  };

  // --- Enquiry Handlers ---
  const handleUpdateEnquiryStatus = async (id: string, newStatus: string) => {
    if (!token) return;
    try {
      await updateAdminEnquiryStatusApi(id, newStatus, undefined, token);
      showToast(`Enquiry marked as ${newStatus}.`);
      refreshAllData();
    } catch (err: any) {
      console.error(err);
    }
  };

  const handleSaveEnquiryNote = async (id: string, notes: string) => {
    if (!token) return;
    try {
      await updateAdminEnquiryStatusApi(id, undefined as any, notes, token);
      showToast('Admin note saved to database.');
      refreshAllData();
    } catch (err: any) {
      console.error(err);
    }
  };

  const handleDeleteEnquiry = async (id: string) => {
    if (!token || !window.confirm('Delete this client enquiry record?')) return;
    try {
      await deleteAdminEnquiryApi(id, token);
      showToast('Enquiry record deleted.');
      refreshAllData();
    } catch (err: any) {
      console.error(err);
    }
  };

  // --- Media Upload Handler ---
  const handleFileUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadFile || !token) return;
    setIsUploading(true);
    try {
      const res = await uploadMediaApi(uploadFile, token);
      setUploadedUrl(res.url);
      showToast(`File uploaded successfully: ${res.fileName}`);
    } catch (err: any) {
      alert(err.message || 'Upload failed');
    } finally {
      setIsUploading(false);
    }
  };

  // --- Site Settings Handler ---
  const handleSaveSiteSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setSiteSaving(true);
    setSiteSaveSuccess(false);
    try {
      await updateAdminSiteContentApi({
        hero_title: siteForm.hero_title,
        hero_subtitle: siteForm.hero_subtitle,
        showreel_url: siteForm.showreel_url,
        about_text: siteForm.about_text,
        contact_email: siteForm.contact_email,
        contact_phone: siteForm.contact_phone
      }, token);
      setSiteSaveSuccess(true);
      showToast('Site settings & copy updated on live website!');
      refreshAllData();
    } catch (err: any) {
      alert(err.message || 'Error updating site content');
    } finally {
      setSiteSaving(false);
    }
  };

  if (isVerifying) {
    return (
      <div className="min-h-screen bg-studio-alabaster flex items-center justify-center">
        <RefreshCw className="w-8 h-8 text-royalViolet animate-spin" />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-studio-alabaster text-obsidian flex flex-col overflow-x-hidden selection:bg-royalViolet/20 selection:text-royalViolet">
      <BackgroundOrbs />

      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 p-4 rounded-2xl liquid-glass-elevated border border-emerald-400 text-xs font-bold text-emerald-900 shadow-2xl flex items-center gap-2 animate-bounce">
          <CheckCircle2 size={16} className="text-emerald-600" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Admin Navigation Header */}
      <header className="sticky top-0 z-40 liquid-glass border-b border-white/80 px-4 sm:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to="/" className="w-8 h-8 rounded-full bg-obsidian flex items-center justify-center text-white font-extrabold text-xs shadow-sm">
            T
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-sm tracking-tight text-obsidian">
                TUSHA.FX Studio Admin
              </span>
              <LiquidBadge size="xs" variant="violet">
                AUTHENTICATED
              </LiquidBadge>
            </div>
            <p className="text-[10px] text-obsidian-subtle hidden sm:block">
              {adminUser?.email}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={refreshAllData}
            className="p-2 rounded-full liquid-glass hover:bg-white text-obsidian cursor-pointer transition-colors"
            title="Refresh database records"
          >
            <RefreshCw size={14} className={isLoadingData ? 'animate-spin' : ''} />
          </button>

          <Link
            to="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-obsidian liquid-glass hover:bg-white transition-all shadow-sm"
          >
            <span>View Live Site</span>
            <ExternalLink size={12} />
          </Link>

          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-red-600 bg-red-50 hover:bg-red-100 transition-colors cursor-pointer"
          >
            <LogOut size={13} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      {/* Main Admin Content Body */}
      <main className="relative z-10 flex-1 max-w-7xl mx-auto w-full p-4 sm:p-6 lg:p-8 space-y-8">

        {/* Overview KPI Strip */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <LiquidGlassCard variant="elevated" className="p-4 sm:p-5 border border-white">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-obsidian-subtle">Total Projects</p>
              <FolderKanban size={16} className="text-royalViolet" />
            </div>
            <p className="text-2xl sm:text-3xl font-black text-obsidian mt-2">{projects.length}</p>
            <div className="flex items-center gap-2 text-[10px] text-obsidian-subtle mt-1">
              <span>{videoProjectsCount} Video/Motion</span>
              <span>•</span>
              <span>{webProjectsCount} Web Dev</span>
            </div>
          </LiquidGlassCard>

          <LiquidGlassCard variant="elevated" className="p-4 sm:p-5 border border-white">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-obsidian-subtle">Client Enquiries</p>
              <Inbox size={16} className="text-electricBlue" />
            </div>
            <div className="flex items-baseline gap-2 mt-2">
              <p className="text-2xl sm:text-3xl font-black text-obsidian">{enquiries.length}</p>
              {unreadEnquiriesCount > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800">
                  {unreadEnquiriesCount} New
                </span>
              )}
            </div>
            <p className="text-[10px] text-obsidian-subtle mt-1">Contact form submissions</p>
          </LiquidGlassCard>

          <LiquidGlassCard variant="elevated" className="p-4 sm:p-5 border border-white">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-obsidian-subtle">Categories</p>
              <Sparkles size={16} className="text-royalViolet" />
            </div>
            <p className="text-2xl sm:text-3xl font-black text-obsidian mt-2">{categories.length}</p>
            <p className="text-[10px] text-obsidian-subtle mt-1">Active portfolio filters</p>
          </LiquidGlassCard>

          <LiquidGlassCard variant="elevated" className="p-4 sm:p-5 border border-white flex flex-col justify-between">
            <p className="text-xs font-bold uppercase tracking-wider text-obsidian-subtle">Quick Action</p>
            <LiquidButton
              variant="primary"
              size="sm"
              onClick={handleOpenAddProject}
              icon={<Plus size={14} />}
              className="mt-2 w-full text-xs"
            >
              Add Project
            </LiquidButton>
          </LiquidGlassCard>
        </section>

        {/* Workspace Tab Navigation Bar */}
        <div className="flex items-center gap-2 border-b border-black/[0.06] pb-3 overflow-x-auto no-scrollbar">
          {[
            { id: 'overview', label: 'Overview', icon: FolderKanban },
            { id: 'projects', label: `Portfolio Management (${projects.length})`, icon: Film },
            { id: 'categories', label: `Categories (${categories.length})`, icon: Sparkles },
            { id: 'enquiries', label: `Enquiries Inbox (${enquiries.length})`, badge: unreadEnquiriesCount, icon: Inbox },
            { id: 'site-settings', label: 'Site Content & Pricing', icon: Settings },
            { id: 'upload', label: 'Media CDN Upload', icon: Upload }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold tracking-wide transition-all cursor-pointer whitespace-nowrap min-h-[42px] select-none ${isActive
                    ? 'bg-obsidian text-white shadow-pill'
                    : 'liquid-glass text-obsidian hover:bg-white'
                  }`}
              >
                <Icon size={14} />
                <span>{tab.label}</span>
                {tab.badge && tab.badge > 0 ? (
                  <span className="w-5 h-5 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center font-black">
                    {tab.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        {/* ========================================================================= */}
        {/* TAB 1: OVERVIEW & QUICK SUMMARY                                          */}
        {/* ========================================================================= */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

              {/* Recent Enquiries Box */}
              <div className="lg:col-span-7">
                <LiquidGlassCard variant="elevated" className="p-6 border border-white space-y-4">
                  <div className="flex items-center justify-between border-b border-black/[0.05] pb-3">
                    <h3 className="text-sm font-bold text-obsidian flex items-center gap-2">
                      <Inbox size={15} className="text-royalViolet" />
                      <span>Recent Client Inquiries</span>
                    </h3>
                    <button
                      onClick={() => setActiveTab('enquiries')}
                      className="text-xs font-bold text-royalViolet hover:underline"
                    >
                      View All ({enquiries.length}) →
                    </button>
                  </div>

                  {enquiries.slice(0, 4).map(enq => (
                    <div key={enq.id} className="p-3.5 rounded-xl bg-white border border-black/[0.04] flex items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-obsidian">{enq.name}</span>
                          <span className={`px-2 py-0.2 rounded-full text-[9px] font-bold uppercase ${enq.status === 'new' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                            }`}>
                            {enq.status}
                          </span>
                        </div>
                        <p className="text-[11px] text-obsidian-subtle mt-0.5">{enq.project_type} • {enq.email}</p>
                      </div>
                      <span className="text-[10px] text-obsidian-subtle">{new Date(enq.created_at).toLocaleDateString()}</span>
                    </div>
                  ))}
                </LiquidGlassCard>
              </div>

              {/* Quick Actions & System Info */}
              <div className="lg:col-span-5 space-y-4">
                <LiquidGlassCard variant="elevated" className="p-6 border border-white space-y-4">
                  <h3 className="text-sm font-bold text-obsidian flex items-center gap-2">
                    <Settings size={15} className="text-electricBlue" />
                    <span>Quick Controls</span>
                  </h3>
                  <div className="space-y-2">
                    <button
                      onClick={handleOpenAddProject}
                      className="w-full text-left p-3 rounded-xl bg-white hover:bg-black/[0.02] border border-black/[0.04] text-xs font-bold flex items-center justify-between transition-colors cursor-pointer"
                    >
                      <span>+ Create New Portfolio Project</span>
                      <ArrowUpRight size={14} className="text-royalViolet" />
                    </button>
                    <button
                      onClick={() => setActiveTab('upload')}
                      className="w-full text-left p-3 rounded-xl bg-white hover:bg-black/[0.02] border border-black/[0.04] text-xs font-bold flex items-center justify-between transition-colors cursor-pointer"
                    >
                      <span>Upload Video Reel / Image CDN</span>
                      <ArrowUpRight size={14} className="text-royalViolet" />
                    </button>
                    <button
                      onClick={() => setActiveTab('site-settings')}
                      className="w-full text-left p-3 rounded-xl bg-white hover:bg-black/[0.02] border border-black/[0.04] text-xs font-bold flex items-center justify-between transition-colors cursor-pointer"
                    >
                      <span>Update Hero Copy & Showreel Stream</span>
                      <ArrowUpRight size={14} className="text-royalViolet" />
                    </button>
                  </div>
                </LiquidGlassCard>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: PORTFOLIO MANAGEMENT                                              */}
        {/* ========================================================================= */}
        {activeTab === 'projects' && (
          <div className="space-y-6">

            {/* Storage Usage & Capacity Limits Banner */}
            <LiquidGlassCard variant="elevated" className="p-5 border border-white space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-black/[0.05] pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-royalViolet/10 flex items-center justify-center text-royalViolet">
                    <HardDrive size={18} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-obsidian">Direct Upload Local Storage & Limits</h4>
                      <LiquidBadge size="xs" variant={storageStatus?.isWarning ? "dark" : "success"}>
                        {storageStatus?.isWarning ? "HIGH USAGE" : "STORAGE HEALTHY"}
                      </LiquidBadge>
                    </div>
                    <p className="text-[11px] text-obsidian-subtle">
                      Supports direct video upload up to 500 MB per file. Direct uploads and Google Drive synced videos are preserved side-by-side.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <LiquidButton
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      setSelectedVideoFile(null);
                      setVideoPreviewUrl(null);
                      setGeneratedThumbnailBlob(null);
                      setGeneratedThumbnailUrl(null);
                      setCustomThumbnailFile(null);
                      setCustomThumbnailPreview(null);
                      setUploadProgress(0);
                      setIsDirectUploadModalOpen(true);
                    }}
                    icon={<Upload size={14} />}
                  >
                    Direct Video Upload
                  </LiquidButton>
                  <button
                    onClick={handleOpenAddProject}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-obsidian liquid-glass hover:bg-white transition-all cursor-pointer shadow-sm"
                  >
                    <Cloud size={14} className="text-electricBlue" />
                    <span>Connect Drive Link</span>
                  </button>
                </div>
              </div>

              {/* Storage Capacity Gauge & Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-1">
                <div className="md:col-span-2 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-obsidian">Storage Allocation</span>
                    <span className="font-mono font-bold text-obsidian">
                      {storageStatus ? `${storageStatus.totalUsedMB} MB / ${storageStatus.maxCapacityGB} GB (${storageStatus.percentUsed}%)` : 'Checking storage...'}
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-black/[0.06] overflow-hidden p-0.5">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${(storageStatus?.percentUsed || 0) >= 85
                          ? 'bg-red-500'
                          : (storageStatus?.percentUsed || 0) >= 70
                            ? 'bg-amber-500'
                            : 'bg-gradient-to-r from-emerald-400 to-royalViolet'
                        }`}
                      style={{ width: `${Math.max(2, storageStatus?.percentUsed || 0)}%` }}
                    />
                  </div>
                  {storageStatus?.isWarning && (
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-800">
                      <AlertTriangle size={13} className="text-amber-600" />
                      <span>Approaching storage limit! Consider removing unused videos to reclaim local disk space.</span>
                    </div>
                  )}
                </div>

                <div className="p-3 rounded-xl bg-white border border-black/[0.04] flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-obsidian-subtle">Direct Upload Files</p>
                    <p className="text-base font-black text-obsidian mt-0.5">
                      {storageStatus?.videoCount || 0} <span className="text-xs font-normal text-obsidian-subtle">videos</span>
                    </p>
                  </div>
                  <FileVideo size={20} className="text-royalViolet opacity-80" />
                </div>

                <div className="p-3 rounded-xl bg-white border border-black/[0.04] flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-obsidian-subtle">Max File Limit</p>
                    <p className="text-base font-black text-obsidian mt-0.5">
                      500 <span className="text-xs font-normal text-obsidian-subtle">MB / file</span>
                    </p>
                  </div>
                  <HardDrive size={20} className="text-emerald-600 opacity-80" />
                </div>
              </div>
            </LiquidGlassCard>

            {/* 6 Portfolio Categories Strip with Live Video Counts */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-obsidian flex items-center gap-2">
                  <Sparkles size={14} className="text-royalViolet" />
                  <span>Portfolio Categories ({PORTFOLIO_MANAGEMENT_CATEGORIES.length})</span>
                </h4>
                {projectCategoryFilter !== 'All' && (
                  <button
                    onClick={() => setProjectCategoryFilter('All')}
                    className="text-xs font-bold text-royalViolet hover:underline cursor-pointer"
                  >
                    Reset to All Projects
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {PORTFOLIO_MANAGEMENT_CATEGORIES.map((catName) => {
                  const count = categoryCounts[catName] || 0;
                  const isSelected = projectCategoryFilter === catName;

                  return (
                    <button
                      key={catName}
                      type="button"
                      onClick={() => setProjectCategoryFilter(isSelected ? 'All' : catName)}
                      className={`p-3.5 rounded-2xl text-left transition-all cursor-pointer flex flex-col justify-between min-h-[100px] ${isSelected
                          ? 'bg-obsidian text-white shadow-pill ring-2 ring-royalViolet/40'
                          : 'liquid-glass hover:bg-white text-obsidian border border-white'
                        }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${isSelected ? 'bg-white/20' : 'bg-black/[0.04]'}`}>
                          {getCategoryIcon(catName)}
                        </div>
                        <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${isSelected ? 'bg-white/20 text-white' : 'bg-black/[0.04] text-obsidian-subtle'
                          }`}>
                          {count}
                        </span>
                      </div>
                      <div className="mt-2">
                        <h5 className="text-xs font-bold leading-tight line-clamp-2">{catName}</h5>
                        <p className={`text-[10px] mt-0.5 ${isSelected ? 'text-white/70' : 'text-obsidian-subtle'}`}>
                          {count === 1 ? '1 Video' : `${count} Videos`}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Filter and Action Header */}
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 pt-2">
              <div className="flex flex-wrap items-center gap-2 flex-1">
                {/* Search Input */}
                <div className="relative min-w-[220px] flex-1 max-w-sm">
                  <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-obsidian-subtle" />
                  <input
                    type="text"
                    value={projectSearch}
                    onChange={e => setProjectSearch(e.target.value)}
                    placeholder="Search video title, tags, tools..."
                    className="w-full pl-9 pr-4 py-2 rounded-xl text-xs bg-white border border-black/10 focus:outline-none focus:ring-2 focus:ring-royalViolet/30"
                  />
                </div>

                {/* Category Dropdown Filter */}
                <select
                  value={projectCategoryFilter}
                  onChange={e => setProjectCategoryFilter(e.target.value)}
                  className="px-3 py-2 rounded-xl text-xs bg-white border border-black/10 font-medium"
                >
                  <option value="All">All Categories ({projects.length})</option>
                  {PORTFOLIO_MANAGEMENT_CATEGORIES.map(c => (
                    <option key={c} value={c}>{c} ({categoryCounts[c] || 0})</option>
                  ))}
                </select>

                {/* Storage Source Filter */}
                <select
                  value={projectStorageFilter}
                  onChange={e => setProjectStorageFilter(e.target.value as any)}
                  className="px-3 py-2 rounded-xl text-xs bg-white border border-black/10 font-medium"
                >
                  <option value="all">All Storage Types</option>
                  <option value="local">Direct Upload (Local Storage)</option>
                  <option value="drive">Google Drive Synced</option>
                </select>

                {/* Status Filter */}
                <select
                  value={projectStatusFilter}
                  onChange={e => setProjectStatusFilter(e.target.value as any)}
                  className="px-3 py-2 rounded-xl text-xs bg-white border border-black/10 font-medium"
                >
                  <option value="all">All Statuses</option>
                  <option value="published">Published Only</option>
                  <option value="draft">Drafts Only</option>
                </select>
              </div>

              <div className="text-xs text-obsidian-subtle font-mono text-right">
                Showing {filteredProjects.length} of {projects.length} videos
              </div>
            </div>

            {/* Projects Grid */}
            {filteredProjects.length === 0 ? (
              <div className="p-12 text-center rounded-3xl liquid-glass border border-white space-y-4">
                <div className="w-12 h-12 rounded-2xl liquid-glass flex items-center justify-center mx-auto text-royalViolet shadow-liquid-sm">
                  <Film size={24} />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-obsidian">No Videos Match Current Filters</h4>
                  <p className="text-xs text-obsidian-subtle max-w-sm mx-auto">
                    Try clearing your search or category filters, or upload a new video directly from your computer.
                  </p>
                </div>
                <LiquidButton
                  variant="primary"
                  size="sm"
                  onClick={() => setIsDirectUploadModalOpen(true)}
                  icon={<Upload size={14} />}
                >
                  Direct Video Upload
                </LiquidButton>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map(proj => {
                  const isLocal = Boolean(proj.source === 'direct-upload' || proj.storageType === 'local' || (proj.videoUrl && proj.videoUrl.startsWith('/uploads')));
                  const isDraft = (proj.tags && proj.tags.includes('draft')) || proj.status === 'draft';
                  const isPortrait = proj.aspectRatio === '9:16' || proj.aspectRatio === '4:5';

                  return (
                    <LiquidGlassCard key={proj.id} variant="elevated" className="p-4 border border-white flex flex-col justify-between">
                      <div>
                        {/* Thumbnail with Overlays */}
                        <div className={`relative ${isPortrait ? 'aspect-[9/16] max-h-[320px]' : 'aspect-video'} rounded-xl overflow-hidden bg-obsidian mb-3 shadow-sm group`}>
                          <img
                            src={proj.thumbnail}
                            alt={proj.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <button
                              type="button"
                              onClick={() => setPreviewModalProject(proj)}
                              className="w-10 h-10 rounded-full bg-white text-obsidian flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-pointer"
                              title="Play Video Preview"
                            >
                              <Play size={16} className="fill-obsidian ml-0.5" />
                            </button>
                          </div>

                          {/* Storage Source Badge */}
                          <div className="absolute top-2 left-2">
                            {isLocal ? (
                              <span className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase bg-violet-600 text-white shadow-sm flex items-center gap-1 backdrop-blur-md">
                                <HardDrive size={10} /> Direct Upload - Local
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase bg-blue-600 text-white shadow-sm flex items-center gap-1 backdrop-blur-md">
                                <Cloud size={10} /> Google Drive Synced
                              </span>
                            )}
                          </div>

                          {/* Top-Right Badges: Status & Featured */}
                          <div className="absolute top-2 right-2 flex items-center gap-1.5">
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${isDraft ? 'bg-amber-400 text-obsidian' : 'bg-emerald-500 text-white'
                              }`}>
                              {isDraft ? 'Draft' : 'Published'}
                            </span>

                            <button
                              onClick={() => handleToggleFeatured(proj)}
                              className={`p-1.5 rounded-full transition-colors cursor-pointer ${proj.featured ? 'bg-amber-400 text-obsidian' : 'bg-black/50 text-white hover:bg-black/70'
                                }`}
                              title={proj.featured ? 'Featured in Showreel' : 'Mark as Featured'}
                            >
                              <Star size={11} className={proj.featured ? 'fill-obsidian' : ''} />
                            </button>
                          </div>

                          {/* Bottom Badges: Ratio & Duration */}
                          <div className="absolute bottom-2 inset-x-2 flex items-center justify-between text-[9px] font-mono text-white/90">
                            <span className="px-1.5 py-0.5 rounded bg-black/60 backdrop-blur-md">
                              {proj.aspectRatio || '16:9'} • {proj.resolution || '4K'}
                            </span>
                            {proj.duration && (
                              <span className="px-1.5 py-0.5 rounded bg-black/60 backdrop-blur-md">
                                {proj.duration}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Project Info */}
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5 text-[10px] font-bold text-royalViolet uppercase">
                            {getCategoryIcon(proj.category)}
                            <span>{proj.category}</span>
                          </div>
                          <h4 className="text-sm font-bold text-obsidian truncate" title={proj.title}>
                            {proj.title}
                          </h4>
                          <p className="text-xs text-obsidian-subtle line-clamp-2 leading-relaxed">
                            {proj.description}
                          </p>
                        </div>

                        {/* Tools Tags */}
                        <div className="flex flex-wrap gap-1 mt-2.5">
                          {proj.tools && proj.tools.slice(0, 3).map(tool => (
                            <span key={tool} className="text-[9px] font-semibold bg-black/[0.04] px-1.5 py-0.5 rounded text-obsidian-subtle">
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Card Actions Footer */}
                      <div className="mt-4 pt-3 border-t border-black/[0.05] flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleToggleStatus(proj)}
                            className="px-2 py-1 rounded-lg text-[10px] font-bold liquid-glass hover:bg-white text-obsidian cursor-pointer transition-colors"
                            title="Toggle Published / Draft status"
                          >
                            {isDraft ? 'Publish' : 'Draft'}
                          </button>
                          <button
                            onClick={() => handleOpenEditProject(proj)}
                            className="p-1.5 rounded-lg liquid-glass hover:bg-white text-obsidian cursor-pointer transition-colors"
                            title="Edit details"
                          >
                            <Edit size={13} />
                          </button>
                          <button
                            onClick={() => handleDeleteProject(String(proj.id), proj.title, isLocal)}
                            className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer transition-colors"
                            title={isLocal ? "Delete project and free up disk space" : "Delete project"}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => setPreviewModalProject(proj)}
                          className="text-[10px] font-bold text-royalViolet flex items-center gap-1 hover:underline cursor-pointer"
                        >
                          <Play size={10} className="fill-royalViolet" />
                          <span>Preview Player</span>
                        </button>
                      </div>
                    </LiquidGlassCard>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 3: CATEGORY MANAGER                                                  */}
        {/* ========================================================================= */}
        {activeTab === 'categories' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-obsidian">Portfolio Categories</h3>
                <p className="text-xs text-obsidian-subtle">Manage active filter categories and ordering.</p>
              </div>

              <LiquidButton
                variant="primary"
                size="sm"
                onClick={handleOpenAddCategory}
                icon={<Plus size={14} />}
              >
                Add Category
              </LiquidButton>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {categories.map((cat, idx) => (
                <LiquidGlassCard key={cat.id || cat.slug} variant="elevated" className="p-4 border border-white flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="w-6 h-6 rounded-full bg-royalViolet/10 text-royalViolet text-xs font-bold flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <span className="text-[10px] text-obsidian-subtle font-mono">
                        {cat.projectCount !== undefined ? `${cat.projectCount} Projects` : ''}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-obsidian">{cat.name}</h4>
                    <p className="text-[10px] font-mono text-obsidian-subtle mt-0.5">slug: {cat.slug}</p>
                  </div>

                  <div className="mt-4 pt-2 border-t border-black/[0.04] flex items-center justify-end gap-1">
                    <button
                      onClick={() => handleOpenEditCategory(cat)}
                      className="p-1.5 rounded-lg liquid-glass hover:bg-white text-obsidian cursor-pointer"
                    >
                      <Edit size={12} />
                    </button>
                    <button
                      onClick={() => handleDeleteCategory(cat)}
                      className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </LiquidGlassCard>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 4: ENQUIRIES INBOX                                                   */}
        {/* ========================================================================= */}
        {activeTab === 'enquiries' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                {['all', 'new', 'in_review', 'replied', 'archived'].map(st => (
                  <button
                    key={st}
                    onClick={() => setEnquiryStatusFilter(st)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${enquiryStatusFilter === st
                        ? 'bg-obsidian text-white'
                        : 'liquid-glass text-obsidian hover:bg-white'
                      }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              <p className="text-xs text-obsidian-subtle">
                Showing {filteredEnquiries.length} of {enquiries.length} enquiries
              </p>
            </div>

            {filteredEnquiries.length === 0 ? (
              <div className="p-12 text-center text-xs text-obsidian-subtle rounded-3xl liquid-glass border border-white">
                No client inquiries found under "{enquiryStatusFilter}".
              </div>
            ) : (
              <div className="space-y-4">
                {filteredEnquiries.map(enq => (
                  <LiquidGlassCard key={enq.id} variant="elevated" className="p-6 border border-white space-y-4">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-black/[0.05] pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-base font-bold text-obsidian">{enq.name}</h4>
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${enq.status === 'new' ? 'bg-amber-100 text-amber-900 border border-amber-300' :
                              enq.status === 'replied' ? 'bg-emerald-100 text-emerald-900 border border-emerald-300' :
                                enq.status === 'in_review' ? 'bg-blue-100 text-blue-900 border border-blue-300' :
                                  'bg-gray-100 text-gray-700'
                            }`}>
                            {enq.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-obsidian-subtle mt-1">
                          <a href={`mailto:${enq.email}`} className="text-royalViolet hover:underline font-medium">
                            {enq.email}
                          </a>
                          {enq.phone && <span>• Phone: {enq.phone}</span>}
                          <span>• {new Date(enq.created_at).toLocaleString()}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          value={enq.status}
                          onChange={e => handleUpdateEnquiryStatus(enq.id, e.target.value)}
                          className="text-xs font-semibold px-3 py-1.5 rounded-xl border border-black/10 bg-white"
                        >
                          <option value="new">Mark New</option>
                          <option value="in_review">In Review</option>
                          <option value="replied">Replied</option>
                          <option value="archived">Archived</option>
                        </select>

                        <button
                          onClick={() => handleDeleteEnquiry(enq.id)}
                          className="p-1.5 rounded-xl text-red-500 hover:bg-red-50 cursor-pointer"
                          title="Delete enquiry"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <p className="text-xs font-bold uppercase tracking-wider text-obsidian">Project Scope:</p>
                        <p className="text-xs font-semibold text-royalViolet">
                          {enq.project_type} {enq.budget && `(Budget: ${enq.budget})`}
                        </p>
                        <div className="p-3.5 rounded-2xl bg-black/[0.02] border border-black/[0.04] text-xs text-obsidian leading-relaxed italic">
                          "{enq.message}"
                        </div>
                      </div>

                      {/* Admin Notes Section */}
                      <div className="space-y-2">
                        <p className="text-xs font-bold uppercase tracking-wider text-obsidian">Internal Studio Notes:</p>
                        <textarea
                          defaultValue={enq.admin_notes || ''}
                          onBlur={e => handleSaveEnquiryNote(enq.id, e.target.value)}
                          placeholder="Add internal notes (quote sent, call scheduled, client preferences)..."
                          className="w-full p-3 rounded-2xl text-xs bg-white border border-black/10 focus:ring-2 focus:ring-royalViolet/30 outline-none resize-none"
                          rows={3}
                        />
                        <div className="flex items-center justify-end gap-2">
                          <a
                            href={`mailto:${enq.email}?subject=RE: ${enq.project_type} Inquiry for TUSHA.FX`}
                            className="text-xs font-bold text-royalViolet hover:underline"
                          >
                            Reply via Email →
                          </a>
                        </div>
                      </div>
                    </div>
                  </LiquidGlassCard>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 5: SITE CONTENT & PRICING EDITOR                                     */}
        {/* ========================================================================= */}
        {activeTab === 'site-settings' && (
          <form onSubmit={handleSaveSiteSettings} className="space-y-6">
            <LiquidGlassCard variant="elevated" className="p-6 sm:p-8 border border-white space-y-6">
              <div className="border-b border-black/[0.05] pb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-obsidian">Global Content & Showreel Editor</h3>
                  <p className="text-xs text-obsidian-subtle">Changes save directly into the production database.</p>
                </div>
                {siteSaveSuccess && (
                  <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                    <CheckCircle2 size={15} />
                    <span>Saved Live!</span>
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-obsidian mb-1.5">
                    Hero Headline
                  </label>
                  <input
                    type="text"
                    value={siteForm.hero_title}
                    onChange={e => setSiteForm({ ...siteForm, hero_title: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl text-xs bg-white border border-black/10"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-obsidian mb-1.5">
                    Cinema Showreel Stream URL (Google Drive / CDN)
                  </label>
                  <input
                    type="text"
                    value={siteForm.showreel_url}
                    onChange={e => setSiteForm({ ...siteForm, showreel_url: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl text-xs bg-white border border-black/10 font-mono"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-obsidian mb-1.5">
                  Hero Subheadline
                </label>
                <input
                  type="text"
                  value={siteForm.hero_subtitle}
                  onChange={e => setSiteForm({ ...siteForm, hero_subtitle: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl text-xs bg-white border border-black/10"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-obsidian mb-1.5">
                  About Me Narrative
                </label>
                <textarea
                  rows={4}
                  value={siteForm.about_text}
                  onChange={e => setSiteForm({ ...siteForm, about_text: e.target.value })}
                  className="w-full p-4 rounded-xl text-xs bg-white border border-black/10 resize-none leading-relaxed"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-obsidian mb-1.5">
                    Studio Contact Email
                  </label>
                  <input
                    type="email"
                    value={siteForm.contact_email}
                    onChange={e => setSiteForm({ ...siteForm, contact_email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl text-xs bg-white border border-black/10"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-obsidian mb-1.5">
                    WhatsApp & Phone
                  </label>
                  <input
                    type="text"
                    value={siteForm.contact_phone}
                    onChange={e => setSiteForm({ ...siteForm, contact_phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl text-xs bg-white border border-black/10"
                    required
                  />
                </div>
              </div>

              <LiquidButton
                type="submit"
                variant="primary"
                size="md"
                disabled={siteSaving}
              >
                {siteSaving ? 'Saving Updates...' : 'Publish Content Updates'}
              </LiquidButton>
            </LiquidGlassCard>
          </form>
        )}

        {/* ========================================================================= */}
        {/* TAB 6: MEDIA CDN UPLOAD                                                  */}
        {/* ========================================================================= */}
        {activeTab === 'upload' && (
          <div className="space-y-6">
            <LiquidGlassCard variant="elevated" className="p-8 border border-white space-y-6">
              <div>
                <h3 className="text-base font-bold text-obsidian">Media Asset Storage Engine</h3>
                <p className="text-xs text-obsidian-subtle">
                  Upload MP4, WebM, MOV video reels or high-res thumbnails up to 150MB. Returns instant accessible URL.
                </p>
              </div>

              <form onSubmit={handleFileUpload} className="p-8 rounded-3xl border-2 border-dashed border-black/15 text-center space-y-4 bg-white/40">
                <Upload className="w-12 h-12 text-royalViolet mx-auto opacity-70" />
                <div>
                  <input
                    type="file"
                    accept="image/*,video/*"
                    onChange={e => setUploadFile(e.target.files ? e.target.files[0] : null)}
                    className="text-xs text-obsidian cursor-pointer"
                  />
                  <p className="text-[11px] text-obsidian-subtle mt-2">
                    Accepts lossy/lossless video clips and stills (JPG, PNG, WebP)
                  </p>
                </div>

                <LiquidButton
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={!uploadFile || isUploading}
                >
                  {isUploading ? 'Streaming to Storage...' : 'Upload Media Asset'}
                </LiquidButton>
              </form>

              {uploadedUrl && (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2">
                  <p className="text-xs font-bold text-emerald-800">Media Upload Succeeded:</p>
                  <div className="flex items-center gap-2 text-xs font-mono bg-white p-2.5 rounded-xl border border-emerald-200">
                    <span className="truncate flex-1">{uploadedUrl}</span>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(uploadedUrl);
                        showToast('Copied media URL to clipboard!');
                      }}
                      className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold"
                    >
                      Copy URL
                    </button>
                  </div>
                </div>
              )}
            </LiquidGlassCard>
          </div>
        )}
      </main>

      {/* ========================================================================= */}
      {/* MODAL: ADD / EDIT PROJECT                                                 */}
      {/* ========================================================================= */}
      {isProjectModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div className="fixed inset-0 bg-obsidian/60 backdrop-blur-md" onClick={() => setIsProjectModalOpen(false)} />
          <div className="relative w-full max-w-2xl liquid-glass-elevated rounded-3xl p-6 sm:p-8 shadow-2xl border border-white z-10 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-black/[0.06] mb-5">
              <h3 className="text-lg font-bold text-obsidian">
                {editingProject ? 'Edit Project' : 'Create New Portfolio Project'}
              </h3>
              <button onClick={() => setIsProjectModalOpen(false)} className="w-8 h-8 rounded-full liquid-glass flex items-center justify-center text-obsidian">
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveProject} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-obsidian mb-1">Project Title *</label>
                  <input
                    type="text"
                    placeholder="e.g. Nike Apex Campaign Commercial"
                    value={projectForm.title}
                    onChange={e => setProjectForm({ ...projectForm, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl text-xs bg-white border border-black/10 focus:ring-2 focus:ring-royalViolet/30 outline-none"
                    required
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-obsidian">Category *</label>
                    <button
                      type="button"
                      onClick={() => setIsCustomCategory(!isCustomCategory)}
                      className="text-[11px] font-bold text-royalViolet hover:underline"
                    >
                      {isCustomCategory ? "← Choose existing" : "+ New Category"}
                    </button>
                  </div>
                  {isCustomCategory || categories.length === 0 ? (
                    <input
                      type="text"
                      placeholder="e.g. Commercial Reels, Wedding Films..."
                      value={projectForm.category_id}
                      onChange={e => setProjectForm({ ...projectForm, category_id: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl text-xs bg-white border border-black/10 focus:ring-2 focus:ring-royalViolet/30 outline-none"
                      required
                    />
                  ) : (
                    <select
                      value={projectForm.category_id}
                      onChange={e => setProjectForm({ ...projectForm, category_id: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl text-xs bg-white border border-black/10 focus:ring-2 focus:ring-royalViolet/30 outline-none"
                      required
                    >
                      {categories.map(c => (
                        <option key={c.id || c.name} value={c.id || c.name}>{c.name}</option>
                      ))}
                    </select>
                  )}
                </div>
              </div>

              {/* Video URL & Google Drive Integration */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-obsidian">Google Drive Video URL *</label>
                    {detectedDriveId && (
                      <span className="text-[10px] font-mono font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-1 border border-emerald-200">
                        <CheckCircle2 size={11} /> Drive ID: {detectedDriveId.slice(0, 8)}...
                      </span>
                    )}
                  </div>
                  <input
                    type="text"
                    value={projectForm.video_url}
                    onChange={e => {
                      const val = e.target.value;
                      const dId = extractGoogleDriveId(val);
                      setProjectForm(prev => ({
                        ...prev,
                        video_url: val,
                        thumbnail_url: (dId && (!prev.thumbnail_url || prev.thumbnail_url.includes('drive.google.com/thumbnail')))
                          ? (getGoogleDriveThumbnailUrl(dId) || prev.thumbnail_url)
                          : prev.thumbnail_url
                      }));
                    }}
                    placeholder="https://drive.google.com/file/d/FILE_ID/view?usp=sharing"
                    className="w-full px-3 py-2 rounded-xl text-xs bg-white border border-black/10 focus:ring-2 focus:ring-royalViolet/30 outline-none"
                    required
                  />
                  <p className="text-[10px] text-obsidian-subtle mt-1">
                    Paste your Google Drive link. We'll automatically convert it into an embed preview.
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-obsidian">Thumbnail URL / Path *</label>
                    {detectedDriveId && (
                      <button
                        type="button"
                        onClick={() => setProjectForm(prev => ({ ...prev, thumbnail_url: getGoogleDriveThumbnailUrl(detectedDriveId) || '' }))}
                        className="text-[10px] font-bold text-royalViolet hover:underline"
                      >
                        Auto-fill from Drive
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    value={projectForm.thumbnail_url}
                    onChange={e => setProjectForm({ ...projectForm, thumbnail_url: e.target.value })}
                    placeholder="https://... or auto-filled from Google Drive"
                    className="w-full px-3 py-2 rounded-xl text-xs bg-white border border-black/10 focus:ring-2 focus:ring-royalViolet/30 outline-none"
                    required
                  />
                  <p className="text-[10px] text-obsidian-subtle mt-1">
                    Thumbnail image for cards before video is clicked.
                  </p>
                </div>
              </div>

              {/* Live Drive Video Embed Preview */}
              {detectedDriveId && (
                <div className="p-3.5 rounded-2xl bg-black/[0.02] border border-black/[0.06] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-obsidian flex items-center gap-1.5">
                      <Play size={13} className="text-royalViolet fill-royalViolet" />
                      Live Drive Embed Preview
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowDrivePreview(!showDrivePreview)}
                      className="text-[11px] font-bold text-royalViolet hover:underline"
                    >
                      {showDrivePreview ? "Hide Preview" : "Show Preview"}
                    </button>
                  </div>
                  {showDrivePreview && (
                    <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-black shadow-inner">
                      <iframe
                        src={getGoogleDriveEmbedUrl(detectedDriveId) || ''}
                        title="Drive Embed Live Preview"
                        className="w-full h-full border-0"
                        allow="autoplay; encrypted-media"
                      />
                    </div>
                  )}
                  <p className="text-[10px] text-obsidian-subtle">
                    💡 Sharing note: Ensure Google Drive file sharing is set to "Anyone with the link can view".
                  </p>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-obsidian mb-1">Description *</label>
                <textarea
                  rows={3}
                  value={projectForm.description}
                  onChange={e => setProjectForm({ ...projectForm, description: e.target.value })}
                  placeholder="Describe the project pacing, color grading, sound design, client goals..."
                  className="w-full p-3 rounded-xl text-xs bg-white border border-black/10 resize-none focus:ring-2 focus:ring-royalViolet/30 outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-obsidian mb-1">Duration</label>
                  <input
                    type="text"
                    value={projectForm.duration}
                    onChange={e => setProjectForm({ ...projectForm, duration: e.target.value })}
                    placeholder="1:00"
                    className="w-full px-3 py-2 rounded-xl text-xs bg-white border border-black/10"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-obsidian mb-1">Tools</label>
                  <input
                    type="text"
                    value={projectForm.tools_used}
                    onChange={e => setProjectForm({ ...projectForm, tools_used: e.target.value })}
                    placeholder="Premiere Pro, DaVinci"
                    className="w-full px-3 py-2 rounded-xl text-xs bg-white border border-black/10"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-obsidian mb-1">FPS / Resolution</label>
                  <input
                    type="text"
                    value={projectForm.resolution}
                    onChange={e => setProjectForm({ ...projectForm, resolution: e.target.value })}
                    placeholder="4K UHD"
                    className="w-full px-3 py-2 rounded-xl text-xs bg-white border border-black/10"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="featured-check"
                  checked={projectForm.is_featured}
                  onChange={e => setProjectForm({ ...projectForm, is_featured: e.target.checked })}
                  className="rounded cursor-pointer"
                />
                <label htmlFor="featured-check" className="text-xs font-bold text-obsidian cursor-pointer">
                  Mark as Featured Showreel Project
                </label>
              </div>

              {/* Cloud Safety Notice */}
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-emerald-50 border border-emerald-200/80 text-[11px] text-emerald-900">
                <ShieldCheck size={16} className="text-emerald-600 flex-shrink-0" />
                <span>
                  <strong>Drive Safety Guarantee:</strong> Saving or deleting projects here only updates your website's database. Your original Google Drive files remain completely untouched.
                </span>
              </div>

              <div className="pt-4 border-t border-black/[0.06] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsProjectModalOpen(false)}
                  className="px-4 py-2 rounded-full text-xs font-bold text-obsidian liquid-glass"
                >
                  Cancel
                </button>
                <LiquidButton type="submit" variant="primary" size="sm" disabled={projectSaving}>
                  {projectSaving ? 'Saving...' : (editingProject ? 'Update Project' : 'Publish Project')}
                </LiquidButton>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: ADD / EDIT CATEGORY                                                */}
      {/* ========================================================================= */}
      {isCategoryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-obsidian/60 backdrop-blur-md" onClick={() => setIsCategoryModalOpen(false)} />
          <div className="relative w-full max-w-md liquid-glass-elevated rounded-3xl p-6 shadow-2xl border border-white z-10">
            <h3 className="text-base font-bold text-obsidian mb-4">
              {editingCategory ? 'Edit Category' : 'Add Category'}
            </h3>

            <form onSubmit={handleSaveCategory} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-obsidian mb-1">Category Name *</label>
                <input
                  type="text"
                  value={categoryForm.name}
                  onChange={e => setCategoryForm({ ...categoryForm, name: e.target.value })}
                  placeholder="e.g. 3D VFX Sequences"
                  className="w-full px-3 py-2 rounded-xl text-xs bg-white border border-black/10"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-obsidian mb-1">Slug (optional)</label>
                <input
                  type="text"
                  value={categoryForm.slug}
                  onChange={e => setCategoryForm({ ...categoryForm, slug: e.target.value })}
                  placeholder="auto-generated if left blank"
                  className="w-full px-3 py-2 rounded-xl text-xs bg-white border border-black/10 font-mono"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCategoryModalOpen(false)}
                  className="px-4 py-2 rounded-full text-xs font-bold text-obsidian liquid-glass"
                >
                  Cancel
                </button>
                <LiquidButton type="submit" variant="primary" size="sm" disabled={categorySaving}>
                  {categorySaving ? 'Saving...' : 'Save Category'}
                </LiquidButton>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: DIRECT VIDEO UPLOAD WITH LIVE PREVIEW & AUTO PROCESSING             */}
      {/* ========================================================================= */}
      {isDirectUploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div
            className="fixed inset-0 bg-obsidian/70 backdrop-blur-md"
            onClick={() => {
              if (!isUploadingDirectVideo) setIsDirectUploadModalOpen(false);
            }}
          />

          <div className="relative w-full max-w-3xl liquid-glass-elevated rounded-3xl p-6 sm:p-8 shadow-2xl border border-white z-10 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-black/[0.06] mb-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-royalViolet/10 flex items-center justify-center text-royalViolet">
                  <Upload size={20} />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-black text-obsidian">
                    Direct Video Upload to Portfolio
                  </h3>
                  <p className="text-xs text-obsidian-subtle">
                    Upload MP4, WebM, or MOV directly from your computer up to 500 MB.
                  </p>
                </div>
              </div>

              {!isUploadingDirectVideo && (
                <button
                  onClick={() => setIsDirectUploadModalOpen(false)}
                  className="w-8 h-8 rounded-full liquid-glass flex items-center justify-center text-obsidian hover:bg-white cursor-pointer"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <form onSubmit={handleSubmitDirectUpload} className="space-y-5">

              {/* Drag and Drop Zone */}
              {!selectedVideoFile ? (
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragOver(true);
                  }}
                  onDragLeave={() => setIsDragOver(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragOver(false);
                    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                      handleVideoFileSelect(e.dataTransfer.files[0]);
                    }
                  }}
                  className={`p-8 sm:p-10 rounded-3xl border-2 border-dashed text-center transition-all ${isDragOver
                      ? 'border-royalViolet bg-royalViolet/10 shadow-liquid-hover scale-[1.01]'
                      : 'border-black/15 bg-white/40 hover:bg-white/60'
                    }`}
                >
                  <div className="w-16 h-16 rounded-2xl liquid-glass flex items-center justify-center mx-auto text-royalViolet shadow-sm mb-3">
                    <FileVideo size={32} />
                  </div>
                  <h4 className="text-sm font-bold text-obsidian">Drag and drop your video file here</h4>
                  <p className="text-xs text-obsidian-subtle mt-1 max-w-sm mx-auto">
                    Supports high-resolution MP4, WebM, and MOV up to 500 MB. Original aspect ratio will be automatically detected.
                  </p>

                  <div className="mt-4 flex items-center justify-center gap-3">
                    <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold text-white bg-obsidian hover:bg-black/80 transition-all cursor-pointer shadow-md">
                      <Upload size={14} />
                      <span>Browse From Computer</span>
                      <input
                        type="file"
                        accept="video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            handleVideoFileSelect(e.target.files[0]);
                          }
                        }}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              ) : (
                /* Video Selected: Live In-Browser Preview & Metadata Extraction */
                <div className="p-4 sm:p-5 rounded-3xl bg-white border border-black/[0.06] space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-xs font-bold text-obsidian truncate max-w-xs sm:max-w-md">
                        {selectedVideoFile.name}
                      </span>
                      <span className="text-[10px] font-mono text-obsidian-subtle">
                        ({(selectedVideoFile.size / (1024 * 1024)).toFixed(2)} MB)
                      </span>
                    </div>

                    {!isUploadingDirectVideo && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedVideoFile(null);
                          setVideoPreviewUrl(null);
                          setGeneratedThumbnailBlob(null);
                          setGeneratedThumbnailUrl(null);
                          setDetectedVideoInfo(null);
                        }}
                        className="text-xs font-bold text-red-600 hover:underline cursor-pointer"
                      >
                        Choose Different File
                      </button>
                    )}
                  </div>

                  {/* Live Player & Auto Detection Badges */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                    {/* Video Player Preview */}
                    <div className="sm:col-span-7 relative rounded-2xl overflow-hidden bg-black flex items-center justify-center shadow-inner max-h-[260px]">
                      {videoPreviewUrl && (
                        <video
                          src={videoPreviewUrl}
                          controls
                          playsInline
                          className="w-full h-full max-h-[260px] object-contain"
                        />
                      )}
                    </div>

                    {/* Auto Detected Info Panel */}
                    <div className="sm:col-span-5 flex flex-col justify-between space-y-3 p-3 rounded-2xl bg-black/[0.02] border border-black/[0.04]">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-obsidian-subtle">
                          Automatic Video Processing
                        </p>
                        <div className="mt-2 space-y-2 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="text-obsidian-subtle">Dimensions:</span>
                            <span className="font-mono font-bold text-obsidian">
                              {detectedVideoInfo ? `${detectedVideoInfo.width} × ${detectedVideoInfo.height} px` : 'Detecting...'}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-obsidian-subtle">Detected Aspect:</span>
                            <span className="font-mono font-bold text-royalViolet px-2 py-0.5 rounded bg-royalViolet/10">
                              {detectedVideoInfo?.detectedRatio || directForm.aspect_ratio}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-obsidian-subtle">Resolution:</span>
                            <span className="font-mono font-bold text-obsidian">
                              {detectedVideoInfo?.detectedResolution || directForm.resolution}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-obsidian-subtle">Duration:</span>
                            <span className="font-mono font-bold text-obsidian">
                              {detectedVideoInfo?.durationFormatted || directForm.duration}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Auto Generated Thumbnail Preview */}
                      <div className="pt-2 border-t border-black/[0.05]">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-obsidian-subtle">
                            Thumbnail Poster
                          </span>
                          <button
                            type="button"
                            onClick={() => setUseCustomThumbnail(!useCustomThumbnail)}
                            className="text-[10px] font-bold text-royalViolet hover:underline"
                          >
                            {useCustomThumbnail ? "Use Auto Frame" : "+ Upload Custom"}
                          </button>
                        </div>

                        {useCustomThumbnail ? (
                          <div className="space-y-2">
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => {
                                if (e.target.files && e.target.files[0]) {
                                  const file = e.target.files[0];
                                  setCustomThumbnailFile(file);
                                  setCustomThumbnailPreview(URL.createObjectURL(file));
                                }
                              }}
                              className="text-xs text-obsidian"
                            />
                            {customThumbnailPreview && (
                              <img
                                src={customThumbnailPreview}
                                alt="Custom poster"
                                className="w-full h-16 object-cover rounded-xl border border-black/10"
                              />
                            )}
                          </div>
                        ) : (
                          generatedThumbnailUrl && (
                            <div className="relative rounded-xl overflow-hidden border border-black/10 h-16 bg-black">
                              <img
                                src={generatedThumbnailUrl}
                                alt="Auto generated frame"
                                className="w-full h-full object-cover"
                              />
                              <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded text-[8px] font-bold bg-black/70 text-white">
                                Auto Frame (1s)
                              </span>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Video Project Details Fields */}
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-obsidian mb-1">
                      Project Title *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Royal Heritage Wedding Reel"
                      value={directForm.title}
                      onChange={(e) => setDirectForm({ ...directForm, title: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl text-xs bg-white border border-black/10 focus:ring-2 focus:ring-royalViolet/30 outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-obsidian mb-1">
                      Portfolio Category *
                    </label>
                    <select
                      value={directForm.category}
                      onChange={(e) => setDirectForm({ ...directForm, category: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl text-xs bg-white border border-black/10 focus:ring-2 focus:ring-royalViolet/30 outline-none font-medium"
                      required
                    >
                      {PORTFOLIO_MANAGEMENT_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-obsidian mb-1">
                    Project Description *
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Brief description of the visual rhythm, color grading, pacing, or client vision..."
                    value={directForm.description}
                    onChange={(e) => setDirectForm({ ...directForm, description: e.target.value })}
                    className="w-full p-3 rounded-xl text-xs bg-white border border-black/10 resize-none focus:ring-2 focus:ring-royalViolet/30 outline-none"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-obsidian mb-1">Aspect Ratio</label>
                    <select
                      value={directForm.aspect_ratio}
                      onChange={(e) => setDirectForm({ ...directForm, aspect_ratio: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded-xl text-xs bg-white border border-black/10 font-mono"
                    >
                      <option value="16:9">16:9 Cinema</option>
                      <option value="9:16">9:16 Vertical Reel</option>
                      <option value="4:5">4:5 Social Portrait</option>
                      <option value="1:1">1:1 Square</option>
                      <option value="2.39:1">2.39:1 Anamorphic</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-obsidian mb-1">Resolution</label>
                    <input
                      type="text"
                      value={directForm.resolution}
                      onChange={(e) => setDirectForm({ ...directForm, resolution: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded-xl text-xs bg-white border border-black/10 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-obsidian mb-1">Status</label>
                    <select
                      value={directForm.status}
                      onChange={(e) => setDirectForm({ ...directForm, status: e.target.value as any })}
                      className="w-full px-2.5 py-1.5 rounded-xl text-xs bg-white border border-black/10 font-medium"
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-obsidian mb-1">Duration</label>
                    <input
                      type="text"
                      value={directForm.duration}
                      onChange={(e) => setDirectForm({ ...directForm, duration: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded-xl text-xs bg-white border border-black/10 font-mono"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="direct-featured"
                      checked={directForm.is_featured}
                      onChange={(e) => setDirectForm({ ...directForm, is_featured: e.target.checked })}
                      className="rounded cursor-pointer"
                    />
                    <label htmlFor="direct-featured" className="text-xs font-bold text-obsidian cursor-pointer">
                      Feature in Primary Showreel
                    </label>
                  </div>

                  <span className="text-[11px] font-mono text-obsidian-subtle">
                    Tools: {directForm.tools_used}
                  </span>
                </div>
              </div>

              {/* Upload Progress Bar (when uploading) */}
              {isUploadingDirectVideo && (
                <div className="p-4 rounded-2xl bg-royalViolet/5 border border-royalViolet/20 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-royalViolet flex items-center gap-1.5">
                      <RefreshCw size={13} className="animate-spin text-royalViolet" />
                      {uploadPhaseText || 'Uploading to local storage...'}
                    </span>
                    <span className="font-mono font-bold text-royalViolet">{uploadProgress}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-black/10 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-royalViolet to-electricBlue transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Submit Buttons */}
              <div className="pt-4 border-t border-black/[0.06] flex items-center justify-end gap-3">
                <button
                  type="button"
                  disabled={isUploadingDirectVideo}
                  onClick={() => setIsDirectUploadModalOpen(false)}
                  className="px-4 py-2 rounded-full text-xs font-bold text-obsidian liquid-glass hover:bg-white transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <LiquidButton
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={isUploadingDirectVideo || !selectedVideoFile}
                  icon={<Upload size={14} />}
                >
                  {isUploadingDirectVideo ? 'Uploading & Processing...' : 'Upload & Publish Video'}
                </LiquidButton>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: IN-DASHBOARD VIDEO PREVIEW PLAYER                                  */}
      {/* ========================================================================= */}
      {previewModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div
            className="fixed inset-0 bg-obsidian/85 backdrop-blur-md"
            onClick={() => setPreviewModalProject(null)}
          />

          <div className="relative w-full max-w-4xl liquid-glass-elevated rounded-3xl p-5 sm:p-6 shadow-2xl border border-white z-10 space-y-4">
            <div className="flex items-center justify-between border-b border-black/[0.06] pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base sm:text-lg font-black text-obsidian">
                    {previewModalProject.title}
                  </h3>
                  {previewModalProject.source === 'direct-upload' || previewModalProject.storageType === 'local' || (previewModalProject.videoUrl && previewModalProject.videoUrl.startsWith('/uploads')) ? (
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase bg-violet-600 text-white flex items-center gap-1">
                      <HardDrive size={10} /> Direct Upload - Local
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase bg-blue-600 text-white flex items-center gap-1">
                      <Cloud size={10} /> Google Drive Stream
                    </span>
                  )}
                </div>
                <p className="text-xs text-royalViolet font-semibold mt-0.5">
                  {previewModalProject.category} • {previewModalProject.aspectRatio || '16:9'} • {previewModalProject.resolution || '4K UHD'}
                </p>
              </div>

              <button
                onClick={() => setPreviewModalProject(null)}
                className="w-8 h-8 rounded-full liquid-glass flex items-center justify-center text-obsidian hover:bg-white cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Video Player */}
            <div className={`relative w-full ${previewModalProject.aspectRatio === '9:16' || previewModalProject.aspectRatio === '4:5'
                ? 'aspect-[9/16] max-h-[520px] mx-auto'
                : 'aspect-video'
              } rounded-2xl overflow-hidden bg-black flex items-center justify-center shadow-2xl`}>
              {previewModalProject.videoUrl ? (
                <video
                  src={previewModalProject.videoUrl}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-contain"
                />
              ) : previewModalProject.fileIds && previewModalProject.fileIds[0] ? (
                <iframe
                  src={getGoogleDriveEmbedUrl(previewModalProject.fileIds[0]) || ''}
                  title={previewModalProject.title}
                  className="w-full h-full border-0"
                  allow="autoplay; encrypted-media; fullscreen"
                />
              ) : (
                <div className="text-white text-xs">No video stream URL found.</div>
              )}
            </div>

            <div className="flex items-center justify-between text-xs text-obsidian-subtle pt-1">
              <span>Tools: {previewModalProject.tools?.join(', ') || 'Premiere Pro'}</span>
              <button
                type="button"
                onClick={() => setPreviewModalProject(null)}
                className="px-4 py-1.5 rounded-full bg-obsidian text-white text-xs font-bold hover:bg-black/80 transition-colors"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
