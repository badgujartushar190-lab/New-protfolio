import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ShieldCheck, LogOut, ExternalLink, Plus, Search, Filter, 
  Trash2, Edit, CheckCircle2, AlertCircle, RefreshCw, Upload, 
  Film, Sparkles, FolderKanban, Inbox, Settings, Play, Eye, 
  ArrowUpRight, Star, Clock, Check, MessageSquare 
} from 'lucide-react';
import { 
  fetchAdminMeApi, adminLogoutApi, fetchPortfolio, fetchCategories, 
  fetchAdminEnquiriesApi, updateAdminEnquiryStatusApi, deleteAdminEnquiryApi,
  createAdminProjectApi, updateAdminProjectApi, deleteAdminProjectApi,
  createAdminCategoryApi, updateAdminCategoryApi, deleteAdminCategoryApi,
  fetchSiteContent, updateAdminSiteContentApi, uploadMediaApi 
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

  // Search & Filter in Portfolio Manager
  const [projectSearch, setProjectSearch] = useState('');
  const [projectCategoryFilter, setProjectCategoryFilter] = useState('All');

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
      const [portRes, catRes, enqRes, siteRes] = await Promise.all([
        fetchPortfolio(),
        fetchCategories(true),
        fetchAdminEnquiriesApi(token),
        fetchSiteContent()
      ]);

      if (portRes && portRes.projects) setProjects(portRes.projects);
      if (catRes) setCategories(catRes);
      if (enqRes && enqRes.data) setEnquiries(enqRes.data);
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

  // KPIs
  const videoProjectsCount = useMemo(() => {
    return projects.filter(p => p.category !== 'Web Development').length;
  }, [projects]);

  const webProjectsCount = useMemo(() => {
    return projects.filter(p => p.category === 'Web Development').length;
  }, [projects]);

  const unreadEnquiriesCount = useMemo(() => {
    return enquiries.filter(e => e.status === 'new').length;
  }, [enquiries]);

  // Filtered Projects
  const filteredProjects = useMemo(() => {
    return projects.filter(p => {
      const matchesSearch = p.title.toLowerCase().includes(projectSearch.toLowerCase()) ||
        p.description.toLowerCase().includes(projectSearch.toLowerCase()) ||
        p.tools.some(t => t.toLowerCase().includes(projectSearch.toLowerCase()));
      const matchesCat = projectCategoryFilter === 'All' || p.category === projectCategoryFilter;
      return matchesSearch && matchesCat;
    });
  }, [projects, projectSearch, projectCategoryFilter]);

  // Filtered Enquiries
  const filteredEnquiries = useMemo(() => {
    if (enquiryStatusFilter === 'all') return enquiries;
    return enquiries.filter(e => e.status === enquiryStatusFilter);
  }, [enquiries, enquiryStatusFilter]);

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

  const handleDeleteProject = async (id: string, title: string) => {
    if (!token || !window.confirm(`Are you sure you want to delete "${title}"?\n\n🛡️ NOTE: This only removes the project from your website portfolio database. Your original Google Drive video file remains completely safe and untouched.`)) return;
    try {
      await deleteAdminProjectApi(id, token);
      showToast(`Project "${title}" removed from website. Drive files untouched.`);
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
            { id: 'projects', label: `Portfolio Manager (${projects.length})`, icon: Film },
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
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold tracking-wide transition-all cursor-pointer whitespace-nowrap min-h-[42px] select-none ${
                  isActive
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
                          <span className={`px-2 py-0.2 rounded-full text-[9px] font-bold uppercase ${
                            enq.status === 'new' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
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
        {/* TAB 2: PORTFOLIO MANAGER                                                 */}
        {/* ========================================================================= */}
        {activeTab === 'projects' && (
          <div className="space-y-6">
            {/* Filter and Action Header */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3 flex-1 max-w-lg">
                <div className="relative flex-1">
                  <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-obsidian-subtle" />
                  <input
                    type="text"
                    value={projectSearch}
                    onChange={e => setProjectSearch(e.target.value)}
                    placeholder="Search by title, description or tools..."
                    className="w-full pl-9 pr-4 py-2 rounded-xl text-xs bg-white border border-black/10 focus:outline-none focus:ring-2 focus:ring-royalViolet/30"
                  />
                </div>

                <select
                  value={projectCategoryFilter}
                  onChange={e => setProjectCategoryFilter(e.target.value)}
                  className="px-3 py-2 rounded-xl text-xs bg-white border border-black/10 font-medium"
                >
                  <option value="All">All Categories</option>
                  {categories.map(c => (
                    <option key={c.id || c.name} value={c.name}>{c.name}</option>
                  ))}
                </select>
              </div>

              <LiquidButton
                variant="primary"
                size="sm"
                onClick={handleOpenAddProject}
                icon={<Plus size={14} />}
              >
                New Project
              </LiquidButton>
            </div>

            {/* Projects Table / Cards Grid */}
            {filteredProjects.length === 0 ? (
              <div className="p-12 text-center rounded-3xl liquid-glass border border-white space-y-4">
                <div className="w-12 h-12 rounded-2xl liquid-glass flex items-center justify-center mx-auto text-royalViolet shadow-liquid-sm">
                  <Film size={24} />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-obsidian">No Portfolio Projects Yet</h4>
                  <p className="text-xs text-obsidian-subtle max-w-sm mx-auto">
                    All old sample projects have been cleaned. Paste a Google Drive video link to publish your first real video!
                  </p>
                </div>
                <LiquidButton
                  variant="primary"
                  size="sm"
                  onClick={handleOpenAddProject}
                  icon={<Plus size={14} />}
                >
                  Add Your First Video Project
                </LiquidButton>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map(proj => (
                  <LiquidGlassCard key={proj.id} variant="elevated" className="p-4 border border-white flex flex-col justify-between">
                    <div>
                      {/* Thumbnail */}
                      <div className="relative aspect-video rounded-xl overflow-hidden bg-obsidian mb-3 shadow-sm">
                        <img src={proj.thumbnail} alt={proj.title} className="w-full h-full object-cover" />
                        <div className="absolute top-2 left-2">
                          <span className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase bg-white/90 text-obsidian shadow-sm">
                            {proj.category}
                          </span>
                        </div>
                        <div className="absolute top-2 right-2">
                          <button
                            onClick={() => handleToggleFeatured(proj)}
                            className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                              proj.featured ? 'bg-amber-400 text-obsidian' : 'bg-black/40 text-white hover:bg-black/60'
                            }`}
                            title={proj.featured ? 'Featured Showreel item' : 'Mark as Featured'}
                          >
                            <Star size={12} className={proj.featured ? 'fill-obsidian' : ''} />
                          </button>
                        </div>
                        {proj.duration && (
                          <div className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded text-[9px] font-mono bg-black/60 text-white">
                            {proj.duration}
                          </div>
                        )}
                      </div>

                      <h4 className="text-sm font-bold text-obsidian truncate">{proj.title}</h4>
                      <p className="text-xs text-obsidian-subtle line-clamp-2 mt-1 leading-relaxed">
                        {proj.description}
                      </p>

                      <div className="flex flex-wrap gap-1 mt-3">
                        {proj.tools && proj.tools.map(tool => (
                          <span key={tool} className="text-[9px] font-semibold bg-black/[0.04] px-1.5 py-0.5 rounded text-obsidian-subtle">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions Footer */}
                    <div className="mt-4 pt-3 border-t border-black/[0.05] flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleOpenEditProject(proj)}
                          className="p-1.5 rounded-lg liquid-glass hover:bg-white text-obsidian cursor-pointer transition-colors"
                          title="Edit project"
                        >
                          <Edit size={13} />
                        </button>
                        <button
                          onClick={() => handleDeleteProject(String(proj.id), proj.title)}
                          className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer transition-colors"
                          title="Delete project"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>

                      {proj.videoUrl && (
                        <a
                          href={proj.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[10px] font-bold text-royalViolet flex items-center gap-1 hover:underline"
                        >
                          <span>Preview Stream</span>
                          <Play size={10} className="fill-royalViolet" />
                        </a>
                      )}
                    </div>
                  </LiquidGlassCard>
                ))}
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
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      enquiryStatusFilter === st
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
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            enq.status === 'new' ? 'bg-amber-100 text-amber-900 border border-amber-300' :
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
    </div>
  );
};
