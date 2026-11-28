import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Upload, Film, MessageSquare, LogOut, Search, Filter, Trash2, Edit3,
  CheckCircle2, AlertCircle, RefreshCw, Play, X, Eye, ExternalLink,
  ShieldCheck, ArrowRight, Lock, Check, Clock, ChevronDown, Video,
  Image as ImageIcon, Sparkles, Layers, AlertTriangle
} from 'lucide-react';
import {
  adminLoginApi, adminLogoutApi, fetchAdminMeApi,
  fetchAdminProjectsApi, createAdminProjectApi, updateAdminProjectApi, deleteAdminProjectApi,
  fetchAdminEnquiriesApi, updateAdminEnquiryStatusApi, deleteAdminEnquiryApi,
  uploadMediaWithProgressApi, uploadMediaApi
} from '../../services/api';
import { Project } from '../../types';
import { BRAND } from '../../data/portfolioData';
import { LiquidGlassCard } from '../../components/ui/LiquidGlassCard';
import { LiquidBadge } from '../../components/ui/LiquidBadge';
import { LiquidButton } from '../../components/ui/LiquidButton';
import { BackgroundOrbs } from '../../components/layout/BackgroundOrbs';
import { extractGoogleDriveId, getGoogleDriveEmbedUrl } from '../../utils/googleDrive';

// The 6 Canonical Portfolio Categories
export const CANONICAL_CATEGORIES = [
  { name: 'Wedding & Event Films', slug: 'wedding-event-films', defaultRatio: '16:9' },
  { name: 'Birthday & Celebration Videos', slug: 'delivery-celebration-videos', defaultRatio: '16:9' },
  { name: 'Instagram Reels & Shorts', slug: 'instagram-reels-shorts', defaultRatio: '9:16' },
  { name: 'Commercial & Brand Ads (UGC)', slug: 'commercial-brand-ads-ugc', defaultRatio: '9:16' },
  { name: 'Product Video Editing', slug: 'producast-video-editing', defaultRatio: '16:9' },
  { name: 'AI Video Production', slug: 'ai-video-production', defaultRatio: '9:16' }
];

export const PrivateDashboardPage: React.FC = () => {
  const navigate = useNavigate();

  // Authentication State
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('tusha_admin_token'));
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState<boolean>(true);
  const [adminUser, setAdminUser] = useState<any>(null);

  // Login Form State (Shown only when unauthenticated)
  const [loginEmail, setLoginEmail] = useState('badgujartushar190@gmail.com');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Dashboard Active Tab: 'upload' | 'videos' | 'enquiries'
  const [activeTab, setActiveTab] = useState<'upload' | 'videos' | 'enquiries'>('upload');

  // Verify auth token on initial load
  useEffect(() => {
    let isMounted = true;
    async function verifyAuth() {
      const storedToken = localStorage.getItem('tusha_admin_token');
      if (!storedToken) {
        if (isMounted) {
          setIsAuthenticated(false);
          setIsCheckingAuth(false);
        }
        return;
      }
      try {
        const res = await fetchAdminMeApi(storedToken);
        if (isMounted && res.success) {
          setAdminUser(res.admin || res.data);
          setIsAuthenticated(true);
        } else {
          throw new Error('Invalid token');
        }
      } catch (err) {
        if (isMounted) {
          localStorage.removeItem('tusha_admin_token');
          setToken(null);
          setIsAuthenticated(false);
        }
      } finally {
        if (isMounted) setIsCheckingAuth(false);
      }
    }
    verifyAuth();
    return () => { isMounted = false; };
  }, []);

  // Handle Login Submit
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setLoginError('');
    try {
      const res = await adminLoginApi(loginEmail.trim(), loginPassword);
      if (res.success && res.token) {
        localStorage.setItem('tusha_admin_token', res.token);
        setToken(res.token);
        setAdminUser(res.admin);
        setIsAuthenticated(true);
      } else {
        throw new Error(res.message || 'Login failed. Please check credentials.');
      }
    } catch (err: any) {
      setLoginError(err.message || 'Invalid credentials. Please verify your email and password.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  // Handle Logout
  const handleLogout = async () => {
    try {
      await adminLogoutApi();
    } catch {}
    localStorage.removeItem('tusha_admin_token');
    setToken(null);
    setAdminUser(null);
    setIsAuthenticated(false);
  };

  // ==========================================
  // TAB 1: UPLOAD NEW VIDEO STATE & HANDLERS
  // ==========================================
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadCategory, setUploadCategory] = useState(CANONICAL_CATEGORIES[0].name);
  const [uploadDescription, setUploadDescription] = useState('');
  const [uploadAspectRatio, setUploadAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [uploadStatus, setUploadStatus] = useState<'published' | 'draft'>('published');

  // Video File State
  const [selectedVideoFile, setSelectedVideoFile] = useState<File | null>(null);
  const [videoPreviewUrl, setVideoPreviewUrl] = useState<string | null>(null);
  const [detectedRatio, setDetectedRatio] = useState<string>('16:9');
  const [detectedDuration, setDetectedDuration] = useState<string>('1:00');

  // Thumbnail File State
  const [selectedThumbFile, setSelectedThumbFile] = useState<File | null>(null);
  const [thumbPreviewUrl, setThumbPreviewUrl] = useState<string | null>(null);
  const [capturedThumbBlob, setCapturedThumbBlob] = useState<Blob | null>(null);
  const [useCapturedThumb, setUseCapturedThumb] = useState<boolean>(true);

  // Upload progress and feedback
  const [isSubmittingVideo, setIsSubmittingVideo] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatusMessage, setUploadStatusMessage] = useState('');
  const [uploadSuccessAlert, setUploadSuccessAlert] = useState<{ title: string; categorySlug: string } | null>(null);
  const [uploadErrorAlert, setUploadErrorAlert] = useState<string | null>(null);

  // Hidden video element reference for frame capture and aspect ratio detection
  const hiddenVideoRef = useRef<HTMLVideoElement | null>(null);

  // When a video file is picked by the user
  const handleVideoFileChange = (file: File) => {
    setSelectedVideoFile(file);
    setUploadErrorAlert(null);
    setUploadSuccessAlert(null);

    // Auto-fill title if empty
    if (!uploadTitle.trim()) {
      const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]/g, ' ');
      setUploadTitle(cleanName.charAt(0).toUpperCase() + cleanName.slice(1));
    }

    // Create object URL for preview and metadata detection
    const objectUrl = URL.createObjectURL(file);
    setVideoPreviewUrl(objectUrl);

    // Load in hidden video element to capture frame and detect dimensions
    const vid = document.createElement('video');
    vid.preload = 'metadata';
    vid.src = objectUrl;
    vid.muted = true;
    vid.playsInline = true;

    vid.onloadedmetadata = () => {
      const width = vid.videoWidth || 1920;
      const height = vid.videoHeight || 1080;
      const isVertical = height > width;
      const ratio = isVertical ? '9:16' : '16:9';
      setDetectedRatio(ratio);
      setUploadAspectRatio(ratio);

      // Duration format mm:ss
      const totalSec = Math.floor(vid.duration || 60);
      const m = Math.floor(totalSec / 60);
      const s = totalSec % 60;
      setDetectedDuration(`${m}:${s < 10 ? '0' : ''}${s}`);

      // Seek to 1s or 25% of duration to capture a rich frame
      vid.currentTime = Math.min(1.0, vid.duration * 0.25 || 1.0);
    };

    vid.onseeked = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = vid.videoWidth || 1280;
        canvas.height = vid.videoHeight || 720;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(vid, 0, 0, canvas.width, canvas.height);
          canvas.toBlob((blob) => {
            if (blob) {
              setCapturedThumbBlob(blob);
              if (!selectedThumbFile) {
                setThumbPreviewUrl(URL.createObjectURL(blob));
                setUseCapturedThumb(true);
              }
            }
          }, 'image/jpeg', 0.9);
        }
      } catch (err) {
        console.warn('Canvas frame capture fallback:', err);
      }
    };
  };

  // When a custom thumbnail image is picked by user
  const handleThumbFileChange = (file: File) => {
    setSelectedThumbFile(file);
    setUseCapturedThumb(false);
    setThumbPreviewUrl(URL.createObjectURL(file));
  };

  // Submit Video Upload Form
  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!uploadTitle.trim()) {
      setUploadErrorAlert('Please enter a video title.');
      return;
    }
    if (!selectedVideoFile) {
      setUploadErrorAlert('Please select a video file from your computer to upload.');
      return;
    }

    setIsSubmittingVideo(true);
    setUploadProgress(0);
    setUploadStatusMessage('Starting upload process...');
    setUploadErrorAlert(null);
    setUploadSuccessAlert(null);

    try {
      // 1. Upload Video File with Progress
      setUploadStatusMessage('Uploading video file to server storage...');
      const videoUploadResult = await uploadMediaWithProgressApi(
        selectedVideoFile,
        (percent) => {
          setUploadProgress(percent);
          setUploadStatusMessage(`Uploading video file (${percent}%)...`);
        },
        token || undefined
      );

      // 2. Upload Thumbnail
      let thumbnailUrl = '/uploads/thumbnails/default_thumb.jpg';
      setUploadStatusMessage('Processing and saving video thumbnail...');

      if (selectedThumbFile) {
        const thumbResult = await uploadMediaApi(selectedThumbFile, token || undefined);
        thumbnailUrl = thumbResult.url;
      } else if (capturedThumbBlob) {
        const thumbFile = new File([capturedThumbBlob], `thumb_${Date.now()}.jpg`, { type: 'image/jpeg' });
        const thumbResult = await uploadMediaApi(thumbFile, token || undefined);
        thumbnailUrl = thumbResult.url;
      }

      // 3. Save Project Record to Database
      setUploadStatusMessage('Registering video in portfolio database...');
      const categoryObj = CANONICAL_CATEGORIES.find(c => c.name === uploadCategory) || CANONICAL_CATEGORIES[0];

      const newProjectPayload = {
        title: uploadTitle.trim(),
        category_id: categoryObj.name,
        description: uploadDescription.trim() || `${uploadTitle} — Master Cut edited in 4K UHD.`,
        video_url: videoUploadResult.url,
        thumbnail_url: thumbnailUrl,
        aspect_ratio: uploadAspectRatio,
        duration: detectedDuration,
        tools_used: 'Premiere Pro, DaVinci Resolve',
        resolution: uploadAspectRatio === '9:16' ? '1080x1920 (9:16)' : '3840x2160 (4K)',
        fps: '60 FPS',
        status: uploadStatus,
        is_featured: false
      };

      const projectRes = await createAdminProjectApi(newProjectPayload, token || undefined);

      // Success!
      setUploadSuccessAlert({
        title: uploadTitle.trim(),
        categorySlug: categoryObj.slug
      });

      // Reset form
      setUploadTitle('');
      setUploadDescription('');
      setSelectedVideoFile(null);
      setVideoPreviewUrl(null);
      setSelectedThumbFile(null);
      setThumbPreviewUrl(null);
      setCapturedThumbBlob(null);
      setUploadProgress(100);

      // Refresh video list in tab 2
      loadProjects();
    } catch (err: any) {
      console.error('Failed to upload video:', err);
      setUploadErrorAlert(err.message || 'Video upload failed. Please verify file format and try again.');
    } finally {
      setIsSubmittingVideo(false);
      setUploadStatusMessage('');
    }
  };

  // ==========================================
  // TAB 2: MANAGE EXISTING VIDEOS STATE & LOGIC
  // ==========================================
  const [projectsList, setProjectsList] = useState<any[]>([]);
  const [isLoadingProjects, setIsLoadingProjects] = useState(false);
  const [videoSearch, setVideoSearch] = useState('');
  const [videoCategoryFilter, setVideoCategoryFilter] = useState('All');
  const [videoStatusFilter, setVideoStatusFilter] = useState<'All' | 'published' | 'draft'>('All');

  // Edit Video Modal State
  const [editingVideo, setEditingVideo] = useState<any | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editCategory, setEditCategory] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editAspectRatio, setEditAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [editStatus, setEditStatus] = useState<'published' | 'draft'>('published');
  const [editReplacementThumb, setEditReplacementThumb] = useState<File | null>(null);
  const [editThumbPreview, setEditThumbPreview] = useState<string>('');
  const [isSavingEdit, setIsSavingEdit] = useState(false);
  const [editError, setEditError] = useState('');

  // Delete Confirmation Modal State
  const [deletingVideo, setDeletingVideo] = useState<any | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // In-Dashboard Video Preview Lightbox
  const [previewVideo, setPreviewVideo] = useState<any | null>(null);

  // Load Projects from Admin API
  const loadProjects = async () => {
    setIsLoadingProjects(true);
    try {
      const data = await fetchAdminProjectsApi(token || undefined);
      setProjectsList(data || []);
    } catch (err) {
      console.warn('Failed to load admin projects:', err);
    } finally {
      setIsLoadingProjects(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadProjects();
      loadEnquiries();
    }
  }, [isAuthenticated]);

  // Filtered Projects
  const filteredProjects = useMemo(() => {
    return projectsList.filter(p => {
      // Search filter
      if (videoSearch.trim()) {
        const query = videoSearch.toLowerCase();
        const matchTitle = (p.title || '').toLowerCase().includes(query);
        const matchDesc = (p.description || '').toLowerCase().includes(query);
        if (!matchTitle && !matchDesc) return false;
      }
      // Category filter
      if (videoCategoryFilter !== 'All') {
        const catNorm = (p.category || '').toLowerCase();
        const targetNorm = videoCategoryFilter.toLowerCase();
        if (!catNorm.includes(targetNorm) && !targetNorm.includes(catNorm)) {
          // Check aliases
          if (targetNorm.includes('birthday') && (catNorm.includes('delivery') || catNorm.includes('celebration'))) {
            // match
          } else if (targetNorm.includes('product') && catNorm.includes('producast')) {
            // match
          } else {
            return false;
          }
        }
      }
      // Status filter
      if (videoStatusFilter !== 'All') {
        const pStatus = p.status || 'published';
        if (pStatus !== videoStatusFilter) return false;
      }
      return true;
    });
  }, [projectsList, videoSearch, videoCategoryFilter, videoStatusFilter]);

  // Quick 1-Click Publish / Unpublish Toggle
  const handleTogglePublish = async (project: any) => {
    const currentStatus = project.status || 'published';
    const nextStatus = currentStatus === 'published' ? 'draft' : 'published';

    // Optimistic update
    setProjectsList(prev => prev.map(item => item.id === project.id ? { ...item, status: nextStatus } : item));

    try {
      if (project.source === 'google-drive-folder') {
        // If it's a virtual folder project without DB row, create a DB row to store draft state
        await createAdminProjectApi({
          title: project.title,
          category_id: project.category,
          description: project.description || '',
          video_url: project.videoUrl,
          thumbnail_url: project.thumbnail,
          aspect_ratio: project.aspectRatio || '16:9',
          status: nextStatus
        }, token || undefined);
      } else {
        await updateAdminProjectApi(project.id, { status: nextStatus }, token || undefined);
      }
      loadProjects();
    } catch (err) {
      console.error('Failed to toggle status:', err);
      // Revert on error
      setProjectsList(prev => prev.map(item => item.id === project.id ? { ...item, status: currentStatus } : item));
    }
  };

  // Open Edit Modal
  const handleOpenEdit = (project: any) => {
    setEditingVideo(project);
    setEditTitle(project.title || '');
    setEditCategory(project.category || CANONICAL_CATEGORIES[0].name);
    setEditDescription(project.description || '');
    setEditAspectRatio(project.aspectRatio === '9:16' ? '9:16' : '16:9');
    setEditStatus(project.status || 'published');
    setEditThumbPreview(project.thumbnail || '');
    setEditReplacementThumb(null);
    setEditError('');
  };

  // Save Edit Video
  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingVideo) return;

    setIsSavingEdit(true);
    setEditError('');

    try {
      let finalThumbnailUrl = editingVideo.thumbnail;

      // If replacement thumbnail chosen
      if (editReplacementThumb) {
        const uploadRes = await uploadMediaApi(editReplacementThumb, token || undefined);
        finalThumbnailUrl = uploadRes.url;
      }

      const updatePayload: any = {
        title: editTitle.trim(),
        category_id: editCategory,
        description: editDescription.trim(),
        aspect_ratio: editAspectRatio,
        thumbnail_url: finalThumbnailUrl,
        status: editStatus
      };

      if (editingVideo.source === 'google-drive-folder') {
        // Create DB override row for Drive folder item
        await createAdminProjectApi({
          ...updatePayload,
          video_url: editingVideo.videoUrl,
          file_ids: editingVideo.fileIds ? JSON.stringify(editingVideo.fileIds) : undefined
        }, token || undefined);
      } else {
        await updateAdminProjectApi(editingVideo.id, updatePayload, token || undefined);
      }

      setEditingVideo(null);
      loadProjects();
    } catch (err: any) {
      setEditError(err.message || 'Failed to save video changes.');
    } finally {
      setIsSavingEdit(false);
    }
  };

  // Confirm and Execute Delete Video
  const handleDeleteVideo = async () => {
    if (!deletingVideo) return;
    setIsDeleting(true);
    try {
      if (deletingVideo.source !== 'google-drive-folder') {
        await deleteAdminProjectApi(deletingVideo.id, token || undefined);
      }
      setProjectsList(prev => prev.filter(p => p.id !== deletingVideo.id));
      setDeletingVideo(null);
    } catch (err) {
      console.error('Delete error:', err);
    } finally {
      setIsDeleting(false);
    }
  };

  // ==========================================
  // TAB 3: CLIENT ENQUIRIES STATE & LOGIC
  // ==========================================
  const [enquiriesList, setEnquiriesList] = useState<any[]>([]);
  const [isLoadingEnquiries, setIsLoadingEnquiries] = useState(false);
  const [enquirySearch, setEnquirySearch] = useState('');
  const [enquiryStatusFilter, setEnquiryStatusFilter] = useState<'all' | 'new' | 'replied' | 'in_review'>('all');
  const [deletingEnquiry, setDeletingEnquiry] = useState<any | null>(null);

  const loadEnquiries = async () => {
    setIsLoadingEnquiries(true);
    try {
      const res = await fetchAdminEnquiriesApi(token || undefined, 'all');
      setEnquiriesList(res.data || []);
    } catch (err) {
      console.warn('Failed to load enquiries:', err);
    } finally {
      setIsLoadingEnquiries(false);
    }
  };

  const handleUpdateEnquiryStatus = async (id: string, newStatus: string) => {
    try {
      await updateAdminEnquiryStatusApi(id, newStatus, undefined, token || undefined);
      setEnquiriesList(prev => prev.map(e => e.id === id ? { ...e, status: newStatus } : e));
    } catch (err) {
      console.error('Failed to update enquiry status:', err);
    }
  };

  const handleDeleteEnquiry = async () => {
    if (!deletingEnquiry) return;
    try {
      await deleteAdminEnquiryApi(deletingEnquiry.id, token || undefined);
      setEnquiriesList(prev => prev.filter(e => e.id !== deletingEnquiry.id));
      setDeletingEnquiry(null);
    } catch (err) {
      console.error('Failed to delete enquiry:', err);
    }
  };

  const filteredEnquiries = useMemo(() => {
    return enquiriesList.filter(e => {
      if (enquiryStatusFilter !== 'all' && e.status !== enquiryStatusFilter) return false;
      if (enquirySearch.trim()) {
        const query = enquirySearch.toLowerCase();
        const matchName = (e.name || '').toLowerCase().includes(query);
        const matchEmail = (e.email || '').toLowerCase().includes(query);
        const matchMsg = (e.message || '').toLowerCase().includes(query);
        if (!matchName && !matchEmail && !matchMsg) return false;
      }
      return true;
    });
  }, [enquiriesList, enquiryStatusFilter, enquirySearch]);

  // ==========================================
  // RENDER: LOADING OR UNAUTHENTICATED LOGIN
  // ==========================================
  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-studio-alabaster flex items-center justify-center p-6 text-obsidian">
        <BackgroundOrbs />
        <div className="relative z-10 flex flex-col items-center gap-3">
          <RefreshCw className="w-7 h-7 text-royalViolet animate-spin" />
          <p className="text-xs font-semibold text-obsidian-subtle">Authenticating private access...</p>
        </div>
      </div>
    );
  }

  // If not authenticated, render the private login screen right at /my-control
  if (!isAuthenticated) {
    return (
      <div className="relative min-h-screen bg-studio-alabaster text-obsidian flex flex-col justify-center items-center p-4 sm:p-6 overflow-hidden">
        <BackgroundOrbs />

        <div className="relative z-10 max-w-md w-full mx-auto my-auto py-8 animate-fadeIn">
          <LiquidGlassCard variant="elevated" className="p-8 sm:p-10 border border-white shadow-liquid-lg">
            
            {/* Header Icon */}
            <div className="text-center mb-6 space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-obsidian text-white flex items-center justify-center mx-auto shadow-md">
                <Lock className="w-6 h-6 text-royalViolet" />
              </div>
              <div className="flex justify-center">
                <LiquidBadge size="xs" variant="violet">
                  PRIVATE CONTROL PORTAL
                </LiquidBadge>
              </div>
              <h1 className="text-2xl font-black text-obsidian tracking-tight">
                TUSHA.FX Studio Access
              </h1>
              <p className="text-xs text-obsidian-subtle">
                Enter your administrative credentials to manage portfolio videos and client enquiries.
              </p>
            </div>

            {/* Error Banner */}
            {loginError && (
              <div className="mb-5 p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-600 text-xs flex items-center gap-2 animate-fadeIn">
                <AlertCircle size={16} className="flex-shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-obsidian mb-1.5">
                  Admin Email
                </label>
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="badgujartushar190@gmail.com"
                  className="w-full px-4 py-2.5 rounded-xl text-sm bg-white/90 border border-black/10 focus:ring-2 focus:ring-royalViolet/30 focus:border-royalViolet outline-none transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-obsidian mb-1.5">
                  Admin Password
                </label>
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full px-4 py-2.5 rounded-xl text-sm bg-white/90 border border-black/10 focus:ring-2 focus:ring-royalViolet/30 focus:border-royalViolet outline-none transition-all"
                  required
                />
              </div>

              <div className="pt-2">
                <LiquidButton
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={isLoggingIn}
                  icon={isLoggingIn ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-4 h-4" />}
                  iconPosition="right"
                  className="w-full shadow-md font-bold"
                >
                  {isLoggingIn ? 'Authenticating...' : 'Sign In to Dashboard'}
                </LiquidButton>
              </div>
            </form>
          </LiquidGlassCard>
        </div>
      </div>
    );
  }

  // ==========================================
  // RENDER: SIMPLE, CLEAN PRIVATE DASHBOARD
  // ==========================================
  return (
    <div className="relative min-h-screen bg-studio-alabaster text-obsidian flex flex-col">
      <BackgroundOrbs />

      {/* Top Header Capsule Navigation */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-20 border-b border-black/[0.06] px-4 sm:px-6 py-3">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          
          {/* Brand Left */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-obsidian flex items-center justify-center text-white font-black text-sm shadow-sm">
              T
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-sm tracking-tight text-obsidian">
                  {BRAND.tag}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-royalViolet/10 text-royalViolet border border-royalViolet/20">
                  Control
                </span>
              </div>
              <p className="text-[11px] text-obsidian-subtle">
                {adminUser?.email || 'badgujartushar190@gmail.com'}
              </p>
            </div>
          </div>

          {/* Center 3 Action Tabs + Logout */}
          <div className="flex items-center gap-1.5 p-1 rounded-full bg-black/[0.04] border border-black/[0.05] overflow-x-auto max-w-full">
            <button
              type="button"
              onClick={() => setActiveTab('upload')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                activeTab === 'upload'
                  ? 'bg-royalViolet text-white shadow-sm'
                  : 'text-obsidian-subtle hover:text-obsidian hover:bg-white/60'
              }`}
            >
              <Upload size={14} />
              <span>1. Upload New Video</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('videos')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                activeTab === 'videos'
                  ? 'bg-royalViolet text-white shadow-sm'
                  : 'text-obsidian-subtle hover:text-obsidian hover:bg-white/60'
              }`}
            >
              <Film size={14} />
              <span>2. Manage Existing Videos</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${activeTab === 'videos' ? 'bg-white/20 text-white' : 'bg-black/[0.06] text-obsidian'}`}>
                {projectsList.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('enquiries')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                activeTab === 'enquiries'
                  ? 'bg-royalViolet text-white shadow-sm'
                  : 'text-obsidian-subtle hover:text-obsidian hover:bg-white/60'
              }`}
            >
              <MessageSquare size={14} />
              <span>3. Client Enquiries</span>
              {enquiriesList.filter(e => e.status === 'new').length > 0 && (
                <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-rose-500 text-white font-bold animate-pulse">
                  {enquiriesList.filter(e => e.status === 'new').length} new
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-rose-600 hover:bg-rose-50 transition-colors ml-1"
              title="Logout from Private Dashboard"
            >
              <LogOut size={14} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Tab Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-8 z-10">
        
        {/* ======================================================== */}
        {/* TAB 1: UPLOAD NEW VIDEO                                  */}
        {/* ======================================================== */}
        {activeTab === 'upload' && (
          <div className="max-w-3xl mx-auto space-y-6 animate-fadeIn">
            
            {/* Tab Header Banner */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-black/[0.06]">
              <div>
                <h2 className="text-2xl font-black text-obsidian tracking-tight flex items-center gap-2">
                  <Upload className="w-6 h-6 text-royalViolet" />
                  <span>Upload New Portfolio Video</span>
                </h2>
                <p className="text-xs text-obsidian-subtle mt-0.5">
                  Select a video file from your computer. It will be uploaded, stored, and automatically displayed in your public portfolio.
                </p>
              </div>

              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-royalViolet hover:underline self-start sm:self-auto"
              >
                <span>Preview Public Site</span>
                <ExternalLink size={12} />
              </a>
            </div>

            {/* Success Alert Banner */}
            {uploadSuccessAlert && (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs sm:text-sm space-y-2 animate-fadeIn shadow-sm">
                <div className="flex items-center gap-2 font-bold text-emerald-800">
                  <CheckCircle2 size={18} className="text-emerald-600" />
                  <span>Video Published Successfully!</span>
                </div>
                <p className="text-xs text-emerald-800">
                  <strong>"{uploadSuccessAlert.title}"</strong> is now live in your portfolio category.
                </p>
                <div className="flex items-center gap-2.5 pt-1">
                  <a
                    href={`/portfolio/${uploadSuccessAlert.categorySlug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 rounded-lg text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors inline-flex items-center gap-1"
                  >
                    <span>View in Category Gallery</span>
                    <ExternalLink size={12} />
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveTab('videos')}
                    className="px-3 py-1 rounded-lg text-xs font-bold bg-white text-emerald-800 border border-emerald-300 hover:bg-emerald-50 transition-colors"
                  >
                    Manage Videos
                  </button>
                </div>
              </div>
            )}

            {/* Error Alert Banner */}
            {uploadErrorAlert && (
              <div className="p-4 rounded-2xl bg-rose-50 border border-rose-300 text-rose-900 text-xs sm:text-sm flex items-start gap-2.5 animate-fadeIn">
                <AlertCircle size={18} className="text-rose-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="font-bold">Upload Error</p>
                  <p className="text-xs text-rose-800 mt-0.5">{uploadErrorAlert}</p>
                </div>
              </div>
            )}

            {/* Main Upload Form */}
            <LiquidGlassCard variant="elevated" className="p-6 sm:p-8 border border-white">
              <form onSubmit={handleUploadSubmit} className="space-y-5">
                
                {/* 1. Title */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-obsidian mb-1.5">
                    Video Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={uploadTitle}
                    onChange={(e) => setUploadTitle(e.target.value)}
                    placeholder="e.g. Royal Heritage Wedding Film — Cinematic 4K Master"
                    disabled={isSubmittingVideo}
                    className="w-full px-4 py-2.5 rounded-xl text-sm bg-white/90 text-obsidian border border-black/10 focus:ring-2 focus:ring-royalViolet/30 focus:border-royalViolet outline-none transition-all placeholder:text-obsidian-subtle/50"
                    required
                  />
                </div>

                {/* 2. Category Dropdown (6 Canonical Categories) */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-obsidian mb-1.5">
                    Portfolio Category <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={uploadCategory}
                    onChange={(e) => {
                      const newCat = e.target.value;
                      setUploadCategory(newCat);
                      const catFound = CANONICAL_CATEGORIES.find(c => c.name === newCat);
                      if (catFound && !selectedVideoFile) {
                        setUploadAspectRatio(catFound.defaultRatio as any);
                      }
                    }}
                    disabled={isSubmittingVideo}
                    className="w-full px-4 py-2.5 rounded-xl text-sm bg-white/90 text-obsidian border border-black/10 focus:ring-2 focus:ring-royalViolet/30 focus:border-royalViolet outline-none transition-all cursor-pointer font-semibold"
                  >
                    {CANONICAL_CATEGORIES.map(cat => (
                      <option key={cat.slug} value={cat.name}>
                        {cat.name} ({cat.defaultRatio === '9:16' ? 'Vertical 9:16' : 'Landscape 16:9'})
                      </option>
                    ))}
                  </select>
                </div>

                {/* 3. Description */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-obsidian mb-1.5">
                    Video Description
                  </label>
                  <textarea
                    rows={3}
                    value={uploadDescription}
                    onChange={(e) => setUploadDescription(e.target.value)}
                    placeholder="Brief description of the creative concept, visual pacing, color grading, or client scope..."
                    disabled={isSubmittingVideo}
                    className="w-full px-4 py-2.5 rounded-xl text-sm bg-white/90 text-obsidian border border-black/10 focus:ring-2 focus:ring-royalViolet/30 focus:border-royalViolet outline-none transition-all placeholder:text-obsidian-subtle/50 resize-y"
                  />
                </div>

                {/* 4. Upload Video File Dropzone */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-obsidian mb-1.5">
                    Upload Video File <span className="text-red-500">*</span>
                  </label>
                  
                  <div className={`p-5 rounded-2xl border-2 border-dashed transition-all text-center ${
                    selectedVideoFile
                      ? 'border-royalViolet/50 bg-royalViolet/[0.03]'
                      : 'border-black/15 hover:border-royalViolet/40 bg-black/[0.01]'
                  }`}>
                    {selectedVideoFile ? (
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-3 text-left min-w-0">
                          <div className="w-10 h-10 rounded-xl bg-royalViolet/10 text-royalViolet flex items-center justify-center flex-shrink-0">
                            <Video size={20} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-obsidian truncate">
                              {selectedVideoFile.name}
                            </p>
                            <p className="text-[11px] text-obsidian-subtle">
                              {(selectedVideoFile.size / (1024 * 1024)).toFixed(2)} MB • Detected Aspect Ratio: <strong>{detectedRatio}</strong> ({detectedDuration})
                            </p>
                          </div>
                        </div>

                        <label className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white border border-black/10 text-obsidian hover:bg-black/5 transition-colors cursor-pointer flex-shrink-0">
                          <span>Change Video</span>
                          <input
                            type="file"
                            accept="video/mp4,video/webm,video/quicktime"
                            className="hidden"
                            disabled={isSubmittingVideo}
                            onChange={(e) => {
                              if (e.target.files && e.target.files[0]) {
                                handleVideoFileChange(e.target.files[0]);
                              }
                            }}
                          />
                        </label>
                      </div>
                    ) : (
                      <label className="flex flex-col items-center justify-center cursor-pointer py-4">
                        <div className="w-12 h-12 rounded-2xl bg-royalViolet/10 text-royalViolet flex items-center justify-center mb-2 shadow-sm">
                          <Video size={24} />
                        </div>
                        <span className="text-xs font-bold text-obsidian">
                          Click to select a video file or drag and drop here
                        </span>
                        <span className="text-[11px] text-obsidian-subtle mt-0.5">
                          Supports MP4, MOV, WebM up to 500 MB (9:16 vertical or 16:9 landscape)
                        </span>
                        <input
                          type="file"
                          accept="video/mp4,video/webm,video/quicktime"
                          className="hidden"
                          disabled={isSubmittingVideo}
                          onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                              handleVideoFileChange(e.target.files[0]);
                            }
                          }}
                        />
                      </label>
                    )}
                  </div>
                </div>

                {/* 5. Thumbnail Section (Upload Custom or Auto-captured Frame) */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-obsidian">
                      Video Thumbnail
                    </label>
                    <span className="text-[11px] text-obsidian-subtle">
                      {useCapturedThumb ? 'Auto-captured from video frame' : 'Custom uploaded image'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                    {/* Thumbnail Preview Card */}
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-black/5 border border-black/10 flex items-center justify-center">
                      {thumbPreviewUrl ? (
                        <img
                          src={thumbPreviewUrl}
                          alt="Thumbnail preview"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="text-center p-3 text-obsidian-subtle">
                          <ImageIcon size={24} className="mx-auto mb-1 opacity-40" />
                          <span className="text-[11px]">Select a video to auto-generate thumbnail</span>
                        </div>
                      )}
                    </div>

                    {/* Upload Custom Thumbnail option */}
                    <div className="space-y-2">
                      <label className="block p-3 rounded-xl border border-black/10 bg-white/70 hover:bg-white text-center cursor-pointer transition-colors shadow-sm">
                        <ImageIcon size={18} className="text-royalViolet mx-auto mb-1" />
                        <span className="text-xs font-bold text-obsidian block">Upload Custom Thumbnail</span>
                        <span className="text-[10px] text-obsidian-subtle block">JPG, PNG, WebP</span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          className="hidden"
                          disabled={isSubmittingVideo}
                          onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                              handleThumbFileChange(e.target.files[0]);
                            }
                          }}
                        />
                      </label>

                      {capturedThumbBlob && (
                        <button
                          type="button"
                          onClick={() => {
                            setUseCapturedThumb(true);
                            setSelectedThumbFile(null);
                            setThumbPreviewUrl(URL.createObjectURL(capturedThumbBlob));
                          }}
                          className={`w-full py-1.5 px-3 rounded-xl text-xs font-semibold border transition-colors ${
                            useCapturedThumb
                              ? 'bg-royalViolet/10 text-royalViolet border-royalViolet/30 font-bold'
                              : 'bg-black/[0.02] text-obsidian-subtle border-black/10 hover:text-obsidian'
                          }`}
                        >
                          ✓ Revert to Auto-captured Frame
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* 6. Aspect Ratio & Publish Toggle */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  {/* Aspect Ratio */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-obsidian mb-1.5">
                      Display Aspect Ratio
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setUploadAspectRatio('16:9')}
                        className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                          uploadAspectRatio === '16:9'
                            ? 'bg-royalViolet text-white border-royalViolet shadow-sm'
                            : 'bg-white/80 text-obsidian border-black/10 hover:bg-white'
                        }`}
                      >
                        16:9 (Landscape)
                      </button>
                      <button
                        type="button"
                        onClick={() => setUploadAspectRatio('9:16')}
                        className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                          uploadAspectRatio === '9:16'
                            ? 'bg-royalViolet text-white border-royalViolet shadow-sm'
                            : 'bg-white/80 text-obsidian border-black/10 hover:bg-white'
                        }`}
                      >
                        9:16 (Vertical)
                      </button>
                    </div>
                  </div>

                  {/* Publish / Draft Status */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-obsidian mb-1.5">
                      Publish Status
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setUploadStatus('published')}
                        className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-1.5 ${
                          uploadStatus === 'published'
                            ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                            : 'bg-white/80 text-obsidian border-black/10 hover:bg-white'
                        }`}
                      >
                        <span className="w-2 h-2 rounded-full bg-emerald-300"></span>
                        <span>Publish Live</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setUploadStatus('draft')}
                        className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-1.5 ${
                          uploadStatus === 'draft'
                            ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                            : 'bg-white/80 text-obsidian border-black/10 hover:bg-white'
                        }`}
                      >
                        <span className="w-2 h-2 rounded-full bg-amber-300"></span>
                        <span>Save as Draft</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Progress Bar (when uploading) */}
                {isSubmittingVideo && (
                  <div className="p-4 rounded-xl bg-royalViolet/[0.04] border border-royalViolet/20 space-y-2 animate-fadeIn">
                    <div className="flex items-center justify-between text-xs font-bold text-royalViolet">
                      <span>{uploadStatusMessage}</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-black/10 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-royalViolet to-electricBlue transition-all duration-300"
                        style={{ width: `${uploadProgress}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Submit Button */}
                <div className="pt-3">
                  <LiquidButton
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isSubmittingVideo}
                    icon={
                      isSubmittingVideo ? (
                        <RefreshCw className="w-4 h-4 animate-spin" />
                      ) : (
                        <Upload className="w-4 h-4" />
                      )
                    }
                    iconPosition="right"
                    className="w-full font-bold shadow-md"
                  >
                    {isSubmittingVideo
                      ? 'Uploading & Publishing...'
                      : uploadStatus === 'published'
                      ? 'Upload & Publish to Portfolio'
                      : 'Upload & Save Draft'}
                  </LiquidButton>
                </div>
              </form>
            </LiquidGlassCard>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 2: MANAGE EXISTING VIDEOS                            */}
        {/* ======================================================== */}
        {activeTab === 'videos' && (
          <div className="space-y-6 animate-fadeIn">
            
            {/* Header and Quick Stats */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-black/[0.06]">
              <div>
                <h2 className="text-2xl font-black text-obsidian tracking-tight flex items-center gap-2">
                  <Film className="w-6 h-6 text-royalViolet" />
                  <span>Manage Portfolio Videos</span>
                </h2>
                <p className="text-xs text-obsidian-subtle mt-0.5">
                  View, search, edit titles, switch categories, replace thumbnails, toggle published state, and delete videos.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('upload')}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-royalViolet text-white shadow-sm hover:bg-royalViolet/90 transition-colors flex items-center gap-1.5"
                >
                  <Upload size={13} />
                  <span>Upload New Video</span>
                </button>
                <button
                  type="button"
                  onClick={loadProjects}
                  disabled={isLoadingProjects}
                  className="p-2 rounded-xl text-xs font-semibold bg-white border border-black/10 text-obsidian hover:bg-black/5 transition-colors"
                  title="Refresh video list"
                >
                  <RefreshCw size={14} className={isLoadingProjects ? 'animate-spin' : ''} />
                </button>
              </div>
            </div>

            {/* Filter and Search Bar */}
            <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
              
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-obsidian-subtle" />
                <input
                  type="text"
                  value={videoSearch}
                  onChange={(e) => setVideoSearch(e.target.value)}
                  placeholder="Search videos by title or creative scope..."
                  className="w-full pl-9 pr-4 py-2 rounded-xl text-xs sm:text-sm bg-white/90 text-obsidian border border-black/10 focus:ring-2 focus:ring-royalViolet/20 focus:border-royalViolet outline-none transition-all placeholder:text-obsidian-subtle/50"
                />
                {videoSearch && (
                  <button
                    type="button"
                    onClick={() => setVideoSearch('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-obsidian-subtle hover:text-obsidian text-xs"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              {/* Status and Category Filter Pills */}
              <div className="flex flex-wrap items-center gap-2">
                {/* Category Dropdown Filter */}
                <select
                  value={videoCategoryFilter}
                  onChange={(e) => setVideoCategoryFilter(e.target.value)}
                  className="px-3 py-2 rounded-xl text-xs font-semibold bg-white border border-black/10 text-obsidian outline-none cursor-pointer"
                >
                  <option value="All">All Categories ({projectsList.length})</option>
                  {CANONICAL_CATEGORIES.map(c => (
                    <option key={c.slug} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>

                {/* Status Toggle Buttons */}
                <div className="flex items-center p-0.5 rounded-xl bg-black/[0.04] border border-black/[0.05]">
                  {(['All', 'published', 'draft'] as const).map(statusKey => (
                    <button
                      key={statusKey}
                      type="button"
                      onClick={() => setVideoStatusFilter(statusKey)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all capitalize ${
                        videoStatusFilter === statusKey
                          ? 'bg-white text-obsidian shadow-sm'
                          : 'text-obsidian-subtle hover:text-obsidian'
                      }`}
                    >
                      {statusKey === 'All' ? 'All' : statusKey === 'published' ? 'Live' : 'Drafts'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Video Cards Grid */}
            {isLoadingProjects ? (
              <div className="py-20 text-center space-y-3">
                <RefreshCw className="w-7 h-7 text-royalViolet animate-spin mx-auto" />
                <p className="text-xs text-obsidian-subtle">Loading portfolio videos...</p>
              </div>
            ) : filteredProjects.length === 0 ? (
              <div className="p-12 text-center rounded-2xl border border-dashed border-black/15 bg-white/50 space-y-3">
                <Film size={32} className="mx-auto text-obsidian-subtle opacity-40" />
                <h3 className="font-bold text-sm text-obsidian">No videos match your filter</h3>
                <p className="text-xs text-obsidian-subtle max-w-sm mx-auto">
                  Try adjusting your search query, or upload a new video directly from your computer.
                </p>
                <button
                  type="button"
                  onClick={() => { setVideoSearch(''); setVideoCategoryFilter('All'); setVideoStatusFilter('All'); }}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white border border-black/10 hover:bg-black/5 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredProjects.map((project) => {
                  const isPublished = (project.status || 'published') === 'published';
                  const isDrive = project.storageType === 'drive' || project.source?.includes('drive');

                  return (
                    <LiquidGlassCard
                      key={project.id}
                      variant="elevated"
                      className="p-4 border border-white flex flex-col justify-between group overflow-hidden"
                    >
                      <div>
                        {/* Thumbnail Container with Play Preview Button */}
                        <div className="relative aspect-video rounded-xl overflow-hidden bg-black/10 mb-3 group/thumb">
                          <img
                            src={project.thumbnail}
                            alt={project.title}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover/thumb:scale-105"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80';
                            }}
                          />

                          {/* Aspect Ratio & Source Badges */}
                          <div className="absolute top-2 left-2 flex items-center gap-1.5">
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-black/70 text-white backdrop-blur-md">
                              {project.aspectRatio || '16:9'}
                            </span>
                            {isDrive ? (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-600/85 text-white backdrop-blur-md">
                                Drive
                              </span>
                            ) : (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-600/85 text-white backdrop-blur-md">
                                Local
                              </span>
                            )}
                          </div>

                          {/* Status Badge */}
                          <div className="absolute top-2 right-2">
                            <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full backdrop-blur-md ${
                              isPublished
                                ? 'bg-emerald-600 text-white'
                                : 'bg-amber-500 text-white'
                            }`}>
                              {isPublished ? 'Live' : 'Draft'}
                            </span>
                          </div>

                          {/* Play Preview Overlay */}
                          <button
                            type="button"
                            onClick={() => setPreviewVideo(project)}
                            className="absolute inset-0 bg-black/30 hover:bg-black/50 transition-colors flex items-center justify-center text-white opacity-90 group-hover/thumb:opacity-100"
                            title="Preview video"
                          >
                            <div className="w-10 h-10 rounded-full bg-white/90 text-obsidian flex items-center justify-center shadow-lg group-hover/thumb:scale-110 transition-transform">
                              <Play size={18} className="translate-x-0.5" />
                            </div>
                          </button>
                        </div>

                        {/* Category & Title */}
                        <div className="space-y-1 mb-3">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-royalViolet block">
                            {project.category}
                          </span>
                          <h4 className="text-sm font-bold text-obsidian line-clamp-2 leading-snug">
                            {project.title}
                          </h4>
                          <p className="text-xs text-obsidian-subtle line-clamp-2 leading-relaxed">
                            {project.description || 'No description provided.'}
                          </p>
                        </div>
                      </div>

                      {/* Action Buttons Row */}
                      <div className="pt-3 border-t border-black/[0.06] flex items-center justify-between gap-2">
                        {/* 1-Click Publish / Unpublish Toggle */}
                        <button
                          type="button"
                          onClick={() => handleTogglePublish(project)}
                          className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                            isPublished
                              ? 'bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200'
                              : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
                          }`}
                          title={isPublished ? 'Unpublish (make draft)' : 'Publish (make visible publicly)'}
                        >
                          {isPublished ? 'Unpublish' : 'Publish'}
                        </button>

                        <div className="flex items-center gap-1.5">
                          {/* Edit Button */}
                          <button
                            type="button"
                            onClick={() => handleOpenEdit(project)}
                            className="p-1.5 rounded-lg text-obsidian-subtle hover:text-obsidian hover:bg-black/5 transition-colors border border-black/10"
                            title="Edit Title, Category or Thumbnail"
                          >
                            <Edit3 size={15} />
                          </button>

                          {/* Delete Button */}
                          <button
                            type="button"
                            onClick={() => setDeletingVideo(project)}
                            className="p-1.5 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-50 transition-colors border border-rose-200"
                            title="Delete Video"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    </LiquidGlassCard>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 3: CLIENT ENQUIRIES                                  */}
        {/* ======================================================== */}
        {activeTab === 'enquiries' && (
          <div className="space-y-6 animate-fadeIn">
            
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-black/[0.06]">
              <div>
                <h2 className="text-2xl font-black text-obsidian tracking-tight flex items-center gap-2">
                  <MessageSquare className="w-6 h-6 text-royalViolet" />
                  <span>Client Project Enquiries</span>
                </h2>
                <p className="text-xs text-obsidian-subtle mt-0.5">
                  Manage all client submissions received from your portfolio contact form.
                </p>
              </div>

              <button
                type="button"
                onClick={loadEnquiries}
                disabled={isLoadingEnquiries}
                className="self-start sm:self-auto px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white border border-black/10 hover:bg-black/5 transition-colors flex items-center gap-1.5"
              >
                <RefreshCw size={14} className={isLoadingEnquiries ? 'animate-spin' : ''} />
                <span>Refresh Enquiries</span>
              </button>
            </div>

            {/* Filter and Search Bar */}
            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
              
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-obsidian-subtle" />
                <input
                  type="text"
                  value={enquirySearch}
                  onChange={(e) => setEnquirySearch(e.target.value)}
                  placeholder="Search by client name, email, or message..."
                  className="w-full pl-9 pr-4 py-2 rounded-xl text-xs sm:text-sm bg-white/90 text-obsidian border border-black/10 focus:ring-2 focus:ring-royalViolet/20 focus:border-royalViolet outline-none transition-all placeholder:text-obsidian-subtle/50"
                />
              </div>

              {/* Status Filter Tabs */}
              <div className="flex items-center p-0.5 rounded-xl bg-black/[0.04] border border-black/[0.05]">
                {(['all', 'new', 'in_review', 'replied'] as const).map(st => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setEnquiryStatusFilter(st)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all capitalize ${
                      enquiryStatusFilter === st
                        ? 'bg-white text-obsidian shadow-sm'
                        : 'text-obsidian-subtle hover:text-obsidian'
                    }`}
                  >
                    {st === 'all' ? 'All' : st.replace('_', ' ')}
                  </button>
                ))}
              </div>
            </div>

            {/* Enquiries List */}
            {isLoadingEnquiries ? (
              <div className="py-20 text-center space-y-3">
                <RefreshCw className="w-7 h-7 text-royalViolet animate-spin mx-auto" />
                <p className="text-xs text-obsidian-subtle">Loading client enquiries...</p>
              </div>
            ) : filteredEnquiries.length === 0 ? (
              <div className="p-12 text-center rounded-2xl border border-dashed border-black/15 bg-white/50 space-y-2">
                <MessageSquare size={32} className="mx-auto text-obsidian-subtle opacity-40" />
                <h3 className="font-bold text-sm text-obsidian">No client enquiries found</h3>
                <p className="text-xs text-obsidian-subtle">
                  Submissions from your portfolio "Send a Project Enquiry" form will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredEnquiries.map((enquiry) => {
                  const dateStr = new Date(enquiry.created_at || enquiry.createdAt).toLocaleString('en-IN', {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                    timeZone: 'Asia/Kolkata'
                  });

                  return (
                    <LiquidGlassCard
                      key={enquiry.id}
                      variant="elevated"
                      className="p-5 sm:p-6 border border-white space-y-4"
                    >
                      {/* Top Row: Client Info, Category & Date */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-base font-bold text-obsidian">{enquiry.name}</h3>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-royalViolet/10 text-royalViolet border border-royalViolet/20">
                              {enquiry.project_type || enquiry.projectType}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-obsidian-subtle">
                            <a
                              href={`mailto:${enquiry.email}`}
                              className="text-royalViolet font-medium hover:underline"
                            >
                              {enquiry.email}
                            </a>
                            {enquiry.phone && <span>• {enquiry.phone}</span>}
                            <span>• {dateStr} (IST)</span>
                          </div>
                        </div>

                        {/* Status selector & Actions */}
                        <div className="flex items-center gap-2 self-start sm:self-auto">
                          <select
                            value={enquiry.status || 'new'}
                            onChange={(e) => handleUpdateEnquiryStatus(enquiry.id, e.target.value)}
                            className={`px-3 py-1 rounded-xl text-xs font-bold border outline-none cursor-pointer ${
                              enquiry.status === 'new'
                                ? 'bg-rose-50 text-rose-700 border-rose-200'
                                : enquiry.status === 'replied'
                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                : 'bg-amber-50 text-amber-700 border-amber-200'
                            }`}
                          >
                            <option value="new">New</option>
                            <option value="in_review">In Review</option>
                            <option value="replied">Replied</option>
                            <option value="archived">Archived</option>
                          </select>

                          <button
                            type="button"
                            onClick={() => setDeletingEnquiry(enquiry)}
                            className="p-1.5 rounded-xl text-rose-500 hover:text-rose-700 hover:bg-rose-50 transition-colors border border-rose-200"
                            title="Delete Enquiry"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>

                      {/* Estimated Budget Card */}
                      {enquiry.budget && (
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-black/[0.03] border border-black/[0.05] text-xs">
                          <span className="font-semibold text-obsidian-subtle">Estimated Budget:</span>
                          <span className="font-bold text-royalViolet">{enquiry.budget}</span>
                        </div>
                      )}

                      {/* Project Message / Creative Scope */}
                      <div className="p-4 rounded-xl bg-black/[0.02] border border-black/[0.05] text-xs sm:text-sm text-obsidian leading-relaxed whitespace-pre-wrap font-sans">
                        {enquiry.message}
                      </div>

                      {/* Quick Reply on Email Button */}
                      <div className="flex items-center justify-between pt-1 text-xs">
                        <a
                          href={`mailto:${enquiry.email}?subject=${encodeURIComponent(`Re: Project Enquiry – ${enquiry.project_type || 'Video Editing'}`)}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-obsidian text-white font-bold hover:bg-black/85 transition-colors"
                        >
                          <span>Reply via Email</span>
                          <ExternalLink size={12} />
                        </a>
                        <span className="text-[11px] text-obsidian-subtle">
                          Notification sent to {BRAND.email}
                        </span>
                      </div>
                    </LiquidGlassCard>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>

      {/* ======================================================== */}
      {/* MODAL 1: EDIT VIDEO DETAILS                              */}
      {/* ======================================================== */}
      {editingVideo && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative w-full max-w-xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-black/10 animate-fadeIn my-8">
            <div className="flex items-center justify-between pb-3 border-b border-black/10 mb-4">
              <h3 className="text-lg font-bold text-obsidian flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-royalViolet" />
                <span>Edit Video Details</span>
              </h3>
              <button
                type="button"
                onClick={() => setEditingVideo(null)}
                className="p-1 rounded-lg text-obsidian-subtle hover:text-obsidian"
              >
                <X size={20} />
              </button>
            </div>

            {editError && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                <AlertCircle size={15} />
                <span>{editError}</span>
              </div>
            )}

            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-obsidian mb-1">
                  Video Title
                </label>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl text-sm bg-black/[0.02] border border-black/10 focus:ring-2 focus:ring-royalViolet/20 focus:border-royalViolet outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-obsidian mb-1">
                  Category
                </label>
                <select
                  value={editCategory}
                  onChange={(e) => setEditCategory(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl text-sm bg-black/[0.02] border border-black/10 focus:ring-2 focus:ring-royalViolet/20 focus:border-royalViolet outline-none cursor-pointer"
                >
                  {CANONICAL_CATEGORIES.map(c => (
                    <option key={c.slug} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-obsidian mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl text-sm bg-black/[0.02] border border-black/10 focus:ring-2 focus:ring-royalViolet/20 focus:border-royalViolet outline-none resize-y"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-obsidian mb-1">
                    Aspect Ratio
                  </label>
                  <select
                    value={editAspectRatio}
                    onChange={(e) => setEditAspectRatio(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl text-xs font-bold border border-black/10 bg-black/[0.02] outline-none cursor-pointer"
                  >
                    <option value="16:9">16:9 (Landscape)</option>
                    <option value="9:16">9:16 (Vertical)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-obsidian mb-1">
                    Status
                  </label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl text-xs font-bold border border-black/10 bg-black/[0.02] outline-none cursor-pointer"
                  >
                    <option value="published">🟢 Published (Live)</option>
                    <option value="draft">🟡 Draft (Hidden)</option>
                  </select>
                </div>
              </div>

              {/* Replace Thumbnail */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-obsidian mb-1">
                  Thumbnail Image
                </label>
                <div className="flex items-center gap-3">
                  <div className="w-20 h-14 rounded-lg bg-black/10 overflow-hidden border border-black/10 flex-shrink-0">
                    {editThumbPreview && (
                      <img src={editThumbPreview} alt="Thumbnail preview" className="w-full h-full object-cover" />
                    )}
                  </div>
                  <label className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white border border-black/10 hover:bg-black/5 transition-colors cursor-pointer">
                    <span>Replace Thumbnail</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          const file = e.target.files[0];
                          setEditReplacementThumb(file);
                          setEditThumbPreview(URL.createObjectURL(file));
                        }
                      }}
                    />
                  </label>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end gap-2 border-t border-black/10">
                <button
                  type="button"
                  onClick={() => setEditingVideo(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-obsidian hover:bg-black/5 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingEdit}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-royalViolet text-white hover:bg-royalViolet/90 transition-colors shadow-sm"
                >
                  {isSavingEdit ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 2: DELETE VIDEO CONFIRMATION                       */}
      {/* ======================================================== */}
      {deletingVideo && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-black/10 animate-fadeIn space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
              <AlertTriangle size={24} />
            </div>
            <div className="text-center space-y-1">
              <h3 className="text-base font-bold text-obsidian">Delete this video?</h3>
              <p className="text-xs text-obsidian-subtle">
                Are you sure you want to delete <strong>"{deletingVideo.title}"</strong>? Any stored local video and thumbnail files will be permanently deleted.
              </p>
            </div>
            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeletingVideo(null)}
                disabled={isDeleting}
                className="flex-1 py-2.5 rounded-xl text-xs font-bold text-obsidian bg-black/[0.04] hover:bg-black/[0.08] transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteVideo}
                disabled={isDeleting}
                className="flex-1 py-2.5 rounded-xl text-xs font-bold bg-rose-600 text-white hover:bg-rose-700 transition-colors shadow-sm"
              >
                {isDeleting ? 'Deleting...' : 'Yes, Delete Video'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 3: DELETE ENQUIRY CONFIRMATION                     */}
      {/* ======================================================== */}
      {deletingEnquiry && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl border border-black/10 animate-fadeIn space-y-4">
            <div className="text-center space-y-1">
              <h3 className="text-base font-bold text-obsidian">Delete enquiry?</h3>
              <p className="text-xs text-obsidian-subtle">
                Delete enquiry from <strong>{deletingEnquiry.name}</strong>?
              </p>
            </div>
            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeletingEnquiry(null)}
                className="flex-1 py-2 rounded-xl text-xs font-bold text-obsidian bg-black/[0.04] hover:bg-black/[0.08]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteEnquiry}
                className="flex-1 py-2 rounded-xl text-xs font-bold bg-rose-600 text-white hover:bg-rose-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 4: IN-DASHBOARD VIDEO PREVIEW LIGHTBOX             */}
      {/* ======================================================== */}
      {previewVideo && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-3xl bg-obsidian rounded-3xl overflow-hidden shadow-2xl border border-white/10 animate-fadeIn">
            <div className="flex items-center justify-between p-4 border-b border-white/10 text-white">
              <div className="min-w-0 pr-4">
                <span className="text-[10px] font-bold text-royalViolet uppercase tracking-wider block">
                  {previewVideo.category} • {previewVideo.aspectRatio || '16:9'}
                </span>
                <h4 className="text-sm font-bold truncate">{previewVideo.title}</h4>
              </div>
              <button
                type="button"
                onClick={() => setPreviewVideo(null)}
                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="relative aspect-video bg-black flex items-center justify-center">
              {previewVideo.videoUrl?.startsWith('/uploads/') ? (
                <video
                  src={previewVideo.videoUrl}
                  controls
                  autoPlay
                  className="w-full h-full object-contain"
                />
              ) : previewVideo.fileId || (previewVideo.fileIds && previewVideo.fileIds[0]) ? (
                <iframe
                  src={getGoogleDriveEmbedUrl(previewVideo.fileId || previewVideo.fileIds[0]) || ''}
                  className="w-full h-full border-0"
                  allow="autoplay; encrypted-media; fullscreen"
                />
              ) : previewVideo.videoUrl && extractGoogleDriveId(previewVideo.videoUrl) ? (
                <iframe
                  src={getGoogleDriveEmbedUrl(extractGoogleDriveId(previewVideo.videoUrl)!) || ''}
                  className="w-full h-full border-0"
                  allow="autoplay; encrypted-media; fullscreen"
                />
              ) : (
                <div className="text-white text-xs p-6 text-center">
                  Video source not streamable directly. Thumbnail:
                  <img src={previewVideo.thumbnail} alt="thumbnail" className="mt-2 max-h-48 mx-auto rounded-lg" />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PrivateDashboardPage;
