import React, { useState, useEffect } from 'react';
import { 
  X, Lock, ShieldCheck, Mail, Film, Upload, CheckCircle2, 
  Trash2, ExternalLink, LogOut, RefreshCw, Eye, Tag, AlertCircle 
} from 'lucide-react';
import { 
  adminLoginApi, adminLogoutApi, fetchAdminMeApi, 
  fetchAdminEnquiriesApi, updateAdminEnquiryStatusApi, deleteAdminEnquiryApi,
  createAdminProjectApi, uploadMediaApi, fetchCategories 
} from '../../services/api';
import { LiquidGlassCard } from '../ui/LiquidGlassCard';
import { LiquidBadge } from '../ui/LiquidBadge';
import { LiquidButton } from '../ui/LiquidButton';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({ isOpen, onClose }) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('tusha_admin_token'));
  const [adminUser, setAdminUser] = useState<any>(null);
  
  // Login form state
  const [loginEmail, setLoginEmail] = useState('badgujartushar190@gmail.com');
  const [loginPassword, setLoginPassword] = useState('Tusha@FX2026!Secure');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Active Tab: 'enquiries' | 'new-project' | 'media-upload'
  const [activeTab, setActiveTab] = useState<'enquiries' | 'new-project' | 'media-upload'>('enquiries');

  // Enquiries state
  const [enquiries, setEnquiries] = useState<any[]>([]);
  const [enquiryFilter, setEnquiryFilter] = useState<string>('all');
  const [isLoadingEnquiries, setIsLoadingEnquiries] = useState(false);

  // New Project form state
  const [categories, setCategories] = useState<any[]>([]);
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
    fps: '60 FPS'
  });
  const [isSubmittingProject, setIsSubmittingProject] = useState(false);
  const [projectSuccessMsg, setProjectSuccessMsg] = useState('');

  // Media upload state
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState('');

  // Check auth session
  useEffect(() => {
    if (isOpen && token) {
      fetchAdminMeApi(token)
        .then(res => {
          if (res.success && res.admin) {
            setAdminUser(res.admin);
          }
        })
        .catch(() => {
          localStorage.removeItem('tusha_admin_token');
          setToken(null);
          setAdminUser(null);
        });
    }
  }, [isOpen, token]);

  // Load enquiries & categories when logged in
  useEffect(() => {
    if (isOpen && token) {
      loadEnquiries();
      fetchCategories().then(cats => {
        setCategories(cats);
        if (cats.length > 0 && !projectForm.category_id) {
          setProjectForm(prev => ({ ...prev, category_id: (cats[0] as any).id || '' }));
        }
      });
    }
  }, [isOpen, token, enquiryFilter]);

  const loadEnquiries = async () => {
    if (!token) return;
    setIsLoadingEnquiries(true);
    try {
      const res = await fetchAdminEnquiriesApi(token, enquiryFilter);
      if (res.success) {
        setEnquiries(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoadingEnquiries(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setLoginError('');

    try {
      const res = await adminLoginApi(loginEmail, loginPassword);
      if (res.success && res.token) {
        localStorage.setItem('tusha_admin_token', res.token);
        setToken(res.token);
        setAdminUser(res.admin);
      }
    } catch (err: any) {
      setLoginError(err.message || 'Login failed. Please verify credentials.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await adminLogoutApi();
    localStorage.removeItem('tusha_admin_token');
    setToken(null);
    setAdminUser(null);
  };

  const handleStatusChange = async (enquiryId: string, newStatus: string) => {
    if (!token) return;
    try {
      await updateAdminEnquiryStatusApi(enquiryId, newStatus, undefined, token);
      loadEnquiries();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteEnquiry = async (enquiryId: string) => {
    if (!token || !window.confirm('Delete this enquiry record?')) return;
    try {
      await deleteAdminEnquiryApi(enquiryId, token);
      loadEnquiries();
    } catch (err) {
      console.error(err);
    }
  };

  const handleFileUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadFile || !token) return;
    setIsUploading(true);
    try {
      const res = await uploadMediaApi(uploadFile, token);
      setUploadedUrl(res.url);
      setProjectForm(prev => ({
        ...prev,
        thumbnail_url: uploadFile.type.startsWith('image/') ? res.url : prev.thumbnail_url,
        video_url: uploadFile.type.startsWith('video/') ? res.url : prev.video_url
      }));
    } catch (err: any) {
      alert(err.message || 'Upload failed');
    } finally {
      setIsUploading(false);
    }
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setIsSubmittingProject(true);
    setProjectSuccessMsg('');

    try {
      const res = await createAdminProjectApi(projectForm, token);
      if (res.success) {
        setProjectSuccessMsg('Project created and added to database showcase!');
        setProjectForm({
          title: '',
          category_id: categories[0]?.id || '',
          description: '',
          client_name: '',
          duration: '1:00',
          video_url: '',
          thumbnail_url: '',
          tools_used: 'Premiere Pro, After Effects',
          is_featured: false,
          resolution: '4K UHD',
          fps: '60 FPS'
        });
      }
    } catch (err: any) {
      alert(err.message || 'Failed to create project');
    } finally {
      setIsSubmittingProject(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-obsidian/60 backdrop-blur-xl transition-opacity"
        onClick={onClose}
      />

      {/* Main Container */}
      <div className="relative w-full max-w-4xl liquid-glass-elevated rounded-3xl p-6 sm:p-8 shadow-2xl border border-white z-10 max-h-[92vh] overflow-y-auto">
        
        {/* Top Bar */}
        <div className="flex items-center justify-between pb-5 border-b border-black/[0.06]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-obsidian flex items-center justify-center text-white font-black text-sm shadow-sm">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-extrabold text-obsidian">TUSHA.FX Control Center</h3>
                <LiquidBadge size="xs" variant="violet">PROD BACKEND</LiquidBadge>
              </div>
              <p className="text-xs text-obsidian-subtle">
                {adminUser ? `Signed in as ${adminUser.email}` : 'Secure Administrator Authentication'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {adminUser && (
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 transition-colors cursor-pointer"
              >
                <LogOut size={13} />
                <span>Logout</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full liquid-glass flex items-center justify-center text-obsidian hover:bg-black/5 transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Not Logged In: Login Form */}
        {!adminUser ? (
          <div className="my-8 max-w-md mx-auto">
            <div className="text-center mb-6">
              <Lock className="w-10 h-10 text-royalViolet mx-auto mb-2" />
              <h4 className="text-lg font-bold text-obsidian">Admin Sign In</h4>
              <p className="text-xs text-obsidian-subtle mt-1">Enter your credentials to manage live enquiries and database projects.</p>
            </div>

            {loginError && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs flex items-center gap-2">
                <AlertCircle size={15} />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-obsidian mb-1">Email</label>
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl text-sm bg-white border border-black/10 focus:ring-2 focus:ring-royalViolet/30 outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-obsidian mb-1">Password</label>
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl text-sm bg-white border border-black/10 focus:ring-2 focus:ring-royalViolet/30 outline-none"
                  required
                />
              </div>

              <LiquidButton
                type="submit"
                variant="primary"
                size="md"
                disabled={isLoggingIn}
                className="w-full"
              >
                {isLoggingIn ? 'Authenticating...' : 'Sign In to Dashboard'}
              </LiquidButton>

              <div className="p-3 rounded-xl bg-black/[0.02] border border-black/[0.04] text-[11px] text-obsidian-subtle text-center">
                Default seeded credentials: <strong className="text-obsidian">badgujartushar190@gmail.com</strong> / <strong className="text-obsidian">Tusha@FX2026!Secure</strong>
              </div>
            </form>
          </div>
        ) : (
          /* Logged In: Admin Tabs & Controls */
          <div className="mt-6">
            {/* Nav Tabs */}
            <div className="flex items-center gap-2 border-b border-black/[0.06] pb-3 mb-6">
              <button
                onClick={() => setActiveTab('enquiries')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'enquiries'
                    ? 'bg-obsidian text-white shadow-sm'
                    : 'liquid-glass text-obsidian hover:bg-white'
                }`}
              >
                Client Enquiries ({enquiries.length})
              </button>
              <button
                onClick={() => setActiveTab('new-project')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'new-project'
                    ? 'bg-obsidian text-white shadow-sm'
                    : 'liquid-glass text-obsidian hover:bg-white'
                }`}
              >
                Add New Project
              </button>
              <button
                onClick={() => setActiveTab('media-upload')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'media-upload'
                    ? 'bg-obsidian text-white shadow-sm'
                    : 'liquid-glass text-obsidian hover:bg-white'
                }`}
              >
                Media Upload CDN
              </button>
            </div>

            {/* TAB 1: Enquiries */}
            {activeTab === 'enquiries' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-obsidian">Status:</span>
                    {['all', 'new', 'in_review', 'replied'].map((st) => (
                      <button
                        key={st}
                        onClick={() => setEnquiryFilter(st)}
                        className={`px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                          enquiryFilter === st
                            ? 'bg-royalViolet text-white'
                            : 'bg-black/[0.04] text-obsidian hover:bg-black/[0.08]'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={loadEnquiries}
                    className="p-1.5 rounded-lg liquid-glass text-obsidian hover:bg-white cursor-pointer"
                    title="Refresh inquiries"
                  >
                    <RefreshCw size={14} className={isLoadingEnquiries ? 'animate-spin' : ''} />
                  </button>
                </div>

                {enquiries.length === 0 ? (
                  <div className="p-8 text-center text-xs text-obsidian-subtle rounded-2xl bg-black/[0.02] border border-black/[0.04]">
                    No client enquiries found under "{enquiryFilter}" filter.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {enquiries.map((enq) => (
                      <div
                        key={enq.id}
                        className="p-4 rounded-2xl bg-white border border-black/[0.06] shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                      >
                        <div className="space-y-1 max-w-xl">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-obsidian">{enq.name}</span>
                            <span className="text-xs text-obsidian-subtle">&lt;{enq.email}&gt;</span>
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                              enq.status === 'new' ? 'bg-amber-100 text-amber-800' :
                              enq.status === 'replied' ? 'bg-emerald-100 text-emerald-800' :
                              'bg-blue-100 text-blue-800'
                            }`}>
                              {enq.status}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-royalViolet">
                            {enq.project_type} {enq.budget && `• Budget: ${enq.budget}`}
                          </p>
                          <p className="text-xs text-obsidian/80 leading-relaxed italic bg-black/[0.02] p-2.5 rounded-xl border border-black/[0.03]">
                            "{enq.message}"
                          </p>
                          <p className="text-[10px] text-obsidian-subtle">
                            Received: {new Date(enq.created_at).toLocaleString()}
                          </p>
                        </div>

                        {/* Status switcher & actions */}
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <select
                            value={enq.status}
                            onChange={(e) => handleStatusChange(enq.id, e.target.value)}
                            className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-black/10 bg-white"
                          >
                            <option value="new">Mark New</option>
                            <option value="in_review">In Review</option>
                            <option value="replied">Replied</option>
                            <option value="archived">Archived</option>
                          </select>

                          <button
                            onClick={() => handleDeleteEnquiry(enq.id)}
                            className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                            title="Delete enquiry"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: Add New Project */}
            {activeTab === 'new-project' && (
              <form onSubmit={handleCreateProject} className="space-y-4">
                {projectSuccessMsg && (
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-emerald-600" />
                    <span>{projectSuccessMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-obsidian mb-1">Project Title *</label>
                    <input
                      type="text"
                      value={projectForm.title}
                      onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                      placeholder="e.g. Neon Horizon Music Video"
                      className="w-full px-3 py-2 rounded-xl text-xs bg-white border border-black/10"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-obsidian mb-1">Category *</label>
                    <select
                      value={projectForm.category_id}
                      onChange={(e) => setProjectForm({ ...projectForm, category_id: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl text-xs bg-white border border-black/10"
                      required
                    >
                      {categories.map((c) => (
                        <option key={c.id || c.name} value={c.id || c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-obsidian mb-1">Thumbnail URL / Path *</label>
                    <input
                      type="text"
                      value={projectForm.thumbnail_url}
                      onChange={(e) => setProjectForm({ ...projectForm, thumbnail_url: e.target.value })}
                      placeholder="https://images.unsplash... or /uploads/thumbnails/..."
                      className="w-full px-3 py-2 rounded-xl text-xs bg-white border border-black/10"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-obsidian mb-1">Video Stream / Drive URL</label>
                    <input
                      type="text"
                      value={projectForm.video_url}
                      onChange={(e) => setProjectForm({ ...projectForm, video_url: e.target.value })}
                      placeholder="https://drive.google.com/file/d/... or /uploads/videos/..."
                      className="w-full px-3 py-2 rounded-xl text-xs bg-white border border-black/10"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-obsidian mb-1">Project Description *</label>
                  <textarea
                    rows={3}
                    value={projectForm.description}
                    onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                    placeholder="Editorial pacing, pacing notes, sound design and client story..."
                    className="w-full px-3 py-2 rounded-xl text-xs bg-white border border-black/10 resize-none"
                    required
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-obsidian mb-1">Duration</label>
                    <input
                      type="text"
                      value={projectForm.duration}
                      onChange={(e) => setProjectForm({ ...projectForm, duration: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl text-xs bg-white border border-black/10"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-obsidian mb-1">FPS</label>
                    <input
                      type="text"
                      value={projectForm.fps}
                      onChange={(e) => setProjectForm({ ...projectForm, fps: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl text-xs bg-white border border-black/10"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-obsidian mb-1">Resolution</label>
                    <input
                      type="text"
                      value={projectForm.resolution}
                      onChange={(e) => setProjectForm({ ...projectForm, resolution: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl text-xs bg-white border border-black/10"
                    />
                  </div>
                </div>

                <LiquidButton
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={isSubmittingProject}
                >
                  {isSubmittingProject ? 'Publishing to Database...' : 'Save & Publish Project'}
                </LiquidButton>
              </form>
            )}

            {/* TAB 3: Media Upload */}
            {activeTab === 'media-upload' && (
              <div className="space-y-4">
                <p className="text-xs text-obsidian-subtle">
                  Upload video reels or thumbnail stills directly to server storage with automatic CDN integration.
                </p>

                <form onSubmit={handleFileUpload} className="p-6 rounded-2xl border-2 border-dashed border-black/20 text-center space-y-4 bg-white/50">
                  <Upload className="w-10 h-10 text-royalViolet mx-auto opacity-70" />
                  <div>
                    <input
                      type="file"
                      accept="image/*,video/*"
                      onChange={(e) => setUploadFile(e.target.files ? e.target.files[0] : null)}
                      className="text-xs text-obsidian"
                    />
                    <p className="text-[10px] text-obsidian-subtle mt-1">Supports MP4, WebM, MOV, JPG, PNG, WebP (up to 150MB)</p>
                  </div>

                  <LiquidButton
                    type="submit"
                    variant="primary"
                    size="sm"
                    disabled={!uploadFile || isUploading}
                  >
                    {isUploading ? 'Uploading Media...' : 'Upload Media to Storage'}
                  </LiquidButton>
                </form>

                {uploadedUrl && (
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2">
                    <p className="text-xs font-bold text-emerald-800">Media Uploaded Successfully!</p>
                    <div className="flex items-center gap-2 text-xs font-mono bg-white p-2 rounded-lg border border-emerald-200 truncate">
                      <span className="truncate flex-1">{uploadedUrl}</span>
                      <button
                        onClick={() => navigator.clipboard.writeText(uploadedUrl)}
                        className="px-2 py-1 rounded bg-emerald-600 text-white text-[10px] font-bold"
                      >
                        Copy URL
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
