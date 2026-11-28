import React, { useState, useEffect, useRef } from 'react';
import {
  Mail, Phone, Instagram, Send, CheckCircle2, AlertCircle, ArrowUpRight,
  Clock, ChevronDown, Check, RefreshCw, Heart, PartyPopper, Smartphone,
  Target, Layers, Bot, Sparkles, MessageSquare, LucideIcon
} from 'lucide-react';
import { BRAND } from '../../data/portfolioData';
import { ContactFormData } from '../../types';
import { LiquidGlassCard } from '../ui/LiquidGlassCard';
import { LiquidBadge } from '../ui/LiquidBadge';
import { LiquidButton } from '../ui/LiquidButton';
import { submitEnquiryApi } from '../../services/api';

interface ContactProps {
  initialProjectType?: string;
}

interface CategoryOption {
  id: string;
  name: string;
  badge: string;
  icon: LucideIcon;
  description: string;
}

const PROJECT_CATEGORIES: CategoryOption[] = [
  {
    id: 'wedding-event-films',
    name: 'Wedding & Event Films',
    badge: 'Cinematic 4K',
    icon: Heart,
    description: 'Cinematic teasers, trailers & full multi-cam event edits'
  },
  {
    id: 'birthday-celebration-videos',
    name: 'Birthday & Celebration Videos',
    badge: 'Event Highlights',
    icon: PartyPopper,
    description: 'High-energy milestone celebration & party recap films'
  },
  {
    id: 'instagram-reels-shorts',
    name: 'Instagram Reels & Shorts',
    badge: '9:16 Viral Cuts',
    icon: Smartphone,
    description: 'Fast-paced, hook-driven vertical videos with dynamic motion'
  },
  {
    id: 'commercial-brand-ads-ugc',
    name: 'Commercial & Brand Ads (UGC)',
    badge: 'High Conversion',
    icon: Target,
    description: 'Direct response UGC, product commercials & performance ads'
  },
  {
    id: 'product-video-editing',
    name: 'Product Video Editing',
    badge: 'Showcase & 3D',
    icon: Layers,
    description: 'Sleek e-commerce demos, 3D visual effects & spec ads'
  },
  {
    id: 'ai-video-production',
    name: 'AI Video Production',
    badge: 'Next-Gen AI VFX',
    icon: Bot,
    description: 'Cutting-edge AI avatars, generative visuals & motion synthesis'
  }
];

// Helper to format numeric strings to Indian numbering system (e.g., 15,000 / 1,50,000 / 15,00,000)
function formatIndianNumber(val: string): string {
  const digits = val.replace(/\D/g, '');
  if (!digits) return '';
  const num = parseInt(digits, 10);
  if (isNaN(num)) return '';
  return new Intl.NumberFormat('en-IN').format(num);
}

// Map any initial project type string to one of the canonical 6 categories
function resolveInitialCategory(rawType?: string): string {
  if (!rawType) return PROJECT_CATEGORIES[0].name;
  const lower = rawType.toLowerCase().trim();

  // 1. Direct exact match first
  const found = PROJECT_CATEGORIES.find(c => c.name.toLowerCase() === lower);
  if (found) return found.name;

  // 2. AI Video Production (explicit check before 'product' to prevent 'production' collision)
  if (lower.includes('ai') || lower.includes('artificial') || lower.includes('generative')) {
    return 'AI Video Production';
  }
  if (lower.includes('wedding') || lower.includes('event')) {
    return 'Wedding & Event Films';
  }
  if (lower.includes('birthday') || lower.includes('celebration') || lower.includes('delivery')) {
    return 'Birthday & Celebration Videos';
  }
  if (lower.includes('reel') || lower.includes('short') || lower.includes('instagram') || lower.includes('tiktok')) {
    return 'Instagram Reels & Shorts';
  }
  if (lower.includes('commercial') || lower.includes('brand') || lower.includes('ugc') || lower.includes('ad')) {
    return 'Commercial & Brand Ads (UGC)';
  }
  if (lower.includes('producast') || (lower.includes('product') && !lower.includes('production')) || lower.includes('ecommerce')) {
    return 'Product Video Editing';
  }

  return PROJECT_CATEGORIES[0].name;
}

export const Contact: React.FC<ContactProps> = ({ initialProjectType }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    projectType: resolveInitialCategory(initialProjectType),
    budget: '',
    message: ''
  });

  const [formErrors, setFormErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [submittedData, setSubmittedData] = useState<ContactFormData | null>(null);
  const [honeypot, setHoneypot] = useState('');

  // Dropdown state
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [focusedCategoryIndex, setFocusedCategoryIndex] = useState<number>(-1);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Quick budget presets in INR
  const budgetPresets = [
    { label: '₹15,000', value: '15,000' },
    { label: '₹35,000', value: '35,000' },
    { label: '₹75,000', value: '75,000' },
    { label: '₹1,50,000+', value: '1,50,000' }
  ];

  // Sync initialProjectType when prop changes
  useEffect(() => {
    if (initialProjectType) {
      setFormData(prev => ({
        ...prev,
        projectType: resolveInitialCategory(initialProjectType)
      }));
    }
  }, [initialProjectType]);

  // Click outside listener for category dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent | TouchEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsCategoryOpen(false);
      }
    }
    if (isCategoryOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isCategoryOpen]);

  // Keyboard navigation for dropdown
  const handleDropdownKeyDown = (e: React.KeyboardEvent) => {
    if (!isCategoryOpen) {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setIsCategoryOpen(true);
        const currentIndex = PROJECT_CATEGORIES.findIndex(c => c.name === formData.projectType);
        setFocusedCategoryIndex(currentIndex >= 0 ? currentIndex : 0);
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setFocusedCategoryIndex(prev => (prev < PROJECT_CATEGORIES.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setFocusedCategoryIndex(prev => (prev > 0 ? prev - 1 : PROJECT_CATEGORIES.length - 1));
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (focusedCategoryIndex >= 0 && focusedCategoryIndex < PROJECT_CATEGORIES.length) {
        selectCategory(PROJECT_CATEGORIES[focusedCategoryIndex].name);
      }
    } else if (e.key === 'Escape' || e.key === 'Tab') {
      setIsCategoryOpen(false);
    }
  };

  const selectCategory = (name: string) => {
    setFormData(prev => ({ ...prev, projectType: name }));
    if (formErrors.projectType) {
      setFormErrors(prev => ({ ...prev, projectType: undefined }));
    }
    setIsCategoryOpen(false);
  };

  // Budget change with Indian formatting
  const handleBudgetChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const formatted = formatIndianNumber(raw);
    setFormData(prev => ({ ...prev, budget: formatted }));
    if (formErrors.budget) {
      setFormErrors(prev => ({ ...prev, budget: undefined }));
    }
  };

  const handlePresetBudgetClick = (value: string) => {
    setFormData(prev => ({ ...prev, budget: value }));
    if (formErrors.budget) {
      setFormErrors(prev => ({ ...prev, budget: undefined }));
    }
  };

  // Validation function
  const validate = (): boolean => {
    const errors: Partial<Record<keyof ContactFormData, string>> = {};

    if (!formData.name.trim()) {
      errors.name = 'Please enter your name';
    } else if (formData.name.trim().length < 2) {
      errors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      errors.email = 'Please enter your email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address (e.g. alex@studio.com)';
    }

    if (!formData.projectType.trim()) {
      errors.projectType = 'Please select a project category';
    }

    if (!formData.message.trim()) {
      errors.message = 'Please provide details about your project';
    } else if (formData.message.trim().length < 5) {
      errors.message = 'Project details must be at least 5 characters';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Form submission handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setSubmitStatus('sending');
    setStatusMessage('');

    // Prepare budget formatted string with ₹ prefix for storage
    const formattedPayload: ContactFormData = {
      ...formData,
      budget: formData.budget ? `₹${formData.budget}` : undefined,
      hp_field: honeypot
    };

    try {
      // 1. Send directly to secure server API (saves to SQLite DB for /my-control and forwards to FormSubmit)
      const result = await submitEnquiryApi(formattedPayload);
      setSubmittedData({ ...formData });
      setSubmitStatus('success');
      setStatusMessage(result.message || "Thank you! Your project enquiry has been submitted successfully. I'll get back to you soon.");
      
      // Reset form only on successful delivery
      setFormData({
        name: '',
        email: '',
        projectType: PROJECT_CATEGORIES[0].name,
        budget: '',
        message: ''
      });
      setFormErrors({});
      setHoneypot('');
    } catch (apiErr: any) {
      console.warn('Backend API submission failed, attempting direct FormSubmit client dispatch:', apiErr);

      try {
        // 2. Direct client-side FormSubmit failover to badgujartushar190@gmail.com
        const fsRes = await fetch('https://formsubmit.co/ajax/badgujartushar190@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            _subject: `🎬 New Project Enquiry – ${formData.name} – ${formData.projectType}`,
            _replyto: formData.email,
            _template: 'table',
            _captcha: 'false',
            'Client Name': formData.name,
            'Client Email': formData.email,
            'Project Category': formData.projectType,
            'Estimated Budget': formData.budget ? `₹${formData.budget}` : 'Flexible',
            'Project Scope & Details': formData.message
          })
        });

        const fsJson = await fsRes.json().catch(() => ({}));
        if (!fsRes.ok && fsJson.success !== 'true' && !fsJson.message?.includes('Activation')) {
          throw new Error(fsJson.message || 'FormSubmit failed');
        }

        setSubmittedData({ ...formData });
        setSubmitStatus('success');
        setStatusMessage("Thank you! Your project enquiry has been submitted successfully. I'll get back to you soon.");
        setFormData({
          name: '',
          email: '',
          projectType: PROJECT_CATEGORIES[0].name,
          budget: '',
          message: ''
        });
        setFormErrors({});
        setHoneypot('');
      } catch (clientErr: any) {
        console.error('All enquiry submission pathways failed:', clientErr);
        setSubmitStatus('error');
        setStatusMessage('Failed to submit enquiry. Your entered details have been saved below so you can try again.');
      }
    }
  };

  const handleResetForm = () => {
    setSubmitStatus('idle');
    setStatusMessage('');
    setSubmittedData(null);
  };

  const selectedCategoryObj = PROJECT_CATEGORIES.find(c => c.name === formData.projectType) || PROJECT_CATEGORIES[0];
  const CategoryIcon = selectedCategoryObj.icon;

  return (
    <section id="contact" className="relative py-20 md:py-28 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2">
            <LiquidBadge variant="violet" size="sm">
              <Sparkles className="w-3.5 h-3.5 mr-1" />
              START A PROJECT
            </LiquidBadge>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-obsidian tracking-tight">
            Let's Craft Something <br />
            <span className="bg-gradient-to-r from-royalViolet to-electricBlue bg-clip-text text-transparent">
              Unforgettable Together.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-obsidian-subtle leading-relaxed">
            Have raw footage ready, a viral reel series to edit, or a commercial campaign? Send your inquiry below or reach out directly on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Direct Contact Cards */}
          <div className="lg:col-span-5 space-y-5">
            <LiquidGlassCard variant="elevated" className="p-6 border border-white">
              <h3 className="text-lg font-bold text-obsidian mb-1">Direct Channels</h3>
              <p className="text-xs text-obsidian-subtle mb-6">Average response time: &lt; 2 hours</p>

              <div className="space-y-4">
                {/* Email Card */}
                <a
                  href={`mailto:${BRAND.email}`}
                  className="flex items-center gap-4 p-3.5 rounded-2xl bg-black/[0.02] hover:bg-black/[0.05] transition-colors border border-black/[0.04] group"
                >
                  <div className="w-10 h-10 rounded-xl bg-royalViolet/10 flex items-center justify-center text-royalViolet group-hover:scale-110 transition-transform">
                    <Mail size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-obsidian-subtle">Email Address</p>
                    <p className="text-xs sm:text-sm font-bold text-obsidian truncate">{BRAND.email}</p>
                  </div>
                  <ArrowUpRight size={16} className="text-obsidian-subtle group-hover:text-royalViolet transition-colors" />
                </a>

                {/* WhatsApp & Phone Card */}
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-3.5 rounded-2xl bg-black/[0.02] hover:bg-black/[0.05] transition-colors border border-black/[0.04] group"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform">
                    <Phone size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-obsidian-subtle">WhatsApp & Phone</p>
                    <p className="text-xs sm:text-sm font-bold text-obsidian truncate">{BRAND.phoneDisplay}</p>
                  </div>
                  <ArrowUpRight size={16} className="text-obsidian-subtle group-hover:text-emerald-600 transition-colors" />
                </a>

                {/* Instagram Handle */}
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-3.5 rounded-2xl bg-black/[0.02] hover:bg-black/[0.05] transition-colors border border-black/[0.04] group"
                >
                  <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-600 group-hover:scale-110 transition-transform">
                    <Instagram size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-obsidian-subtle">Instagram Portfolio</p>
                    <p className="text-xs sm:text-sm font-bold text-obsidian truncate">{BRAND.instagramHandle}</p>
                  </div>
                  <ArrowUpRight size={16} className="text-obsidian-subtle group-hover:text-pink-600 transition-colors" />
                </a>
              </div>

              {/* Working Hours / Timezone Info */}
              <div className="mt-6 pt-5 border-t border-black/[0.06] flex items-center gap-2 text-xs text-obsidian-subtle font-medium">
                <Clock size={14} className="text-royalViolet flex-shrink-0" />
                <span>Working hours: Mon – Sat • Available for Worldwide Remote Editing</span>
              </div>
            </LiquidGlassCard>
          </div>

          {/* Right Column: Premium Liquid Glass Enquiry Form */}
          <div className="lg:col-span-7">
            <LiquidGlassCard
              variant="elevated"
              overflowHidden={false}
              className="p-6 sm:p-8 border border-white overflow-visible relative"
            >
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-xl font-bold text-obsidian">Send a Project Enquiry</h3>
                <span className="text-[11px] font-medium text-obsidian-subtle bg-black/[0.04] px-2.5 py-1 rounded-full">
                  Step 1 of 1
                </span>
              </div>
              <p className="text-xs text-obsidian-subtle mb-6">
                Tell me about your video project to receive a custom quote, timeline and editing proposal.
              </p>

              {/* Success Notification Banner */}
              {submitStatus === 'success' && (
                <div className="mb-6 p-5 rounded-2xl bg-gradient-to-br from-emerald-500/10 via-emerald-500/5 to-transparent border border-emerald-500/30 text-emerald-900 shadow-sm animate-fadeIn">
                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-sm text-emerald-900">Enquiry Received Successfully!</h4>
                      <p className="text-xs text-emerald-800 mt-1 leading-relaxed">
                        {statusMessage}
                      </p>
                      {submittedData && (
                        <div className="mt-3 p-3 bg-white/70 rounded-xl text-xs space-y-1 text-obsidian border border-emerald-500/20">
                          <p><span className="font-semibold text-obsidian-subtle">Category:</span> {submittedData.projectType}</p>
                          {submittedData.budget && (
                            <p><span className="font-semibold text-obsidian-subtle">Estimated Budget:</span> ₹{submittedData.budget}</p>
                          )}
                        </div>
                      )}
                      <div className="mt-4 flex flex-wrap gap-2.5">
                        <button
                          type="button"
                          onClick={handleResetForm}
                          className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors shadow-sm"
                        >
                          Send Another Enquiry
                        </button>
                        <a
                          href={BRAND.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-white text-emerald-700 hover:bg-emerald-50 transition-colors border border-emerald-300"
                        >
                          Message on WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Error Notification Banner */}
              {submitStatus === 'error' && (
                <div className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-900 text-xs sm:text-sm flex items-start gap-3 animate-fadeIn">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-bold">Unable to send enquiry</p>
                    <p className="mt-0.5 text-xs text-red-800 leading-relaxed">
                      {statusMessage || 'An error occurred while delivering your message. Your entered details have been preserved below so you can retry.'}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setSubmitStatus('idle')}
                        className="px-3 py-1 rounded-lg text-xs font-semibold bg-red-600 text-white hover:bg-red-700 transition-colors shadow-sm"
                      >
                        Dismiss & Retry
                      </button>
                      <a
                        href={BRAND.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1 rounded-lg text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors shadow-sm"
                      >
                        WhatsApp
                      </a>
                      <a
                        href={`mailto:${BRAND.email}`}
                        className="px-3 py-1 rounded-lg text-xs font-semibold bg-white border border-red-200 text-red-700 hover:bg-red-50 transition-colors shadow-sm"
                      >
                        Direct Email
                      </a>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Honeypot field for bot spam protection - hidden from legitimate human users */}
                <div className="hidden" aria-hidden="true" style={{ display: 'none' }}>
                  <label htmlFor="hp_field">Leave this field blank</label>
                  <input
                    id="hp_field"
                    type="text"
                    name="hp_field"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>
                {/* 1. Name & Email row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name Input */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-obsidian mb-1.5">
                      Your Name <span className="text-red-500 font-bold">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={formData.name}
                        disabled={submitStatus === 'sending'}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (formErrors.name) setFormErrors({ ...formErrors, name: undefined });
                        }}
                        placeholder="e.g. Alex Rivera"
                        className={`w-full px-4 py-3 rounded-xl text-sm bg-white/85 text-obsidian border transition-all ${
                          formErrors.name
                            ? 'border-red-400 focus:ring-2 focus:ring-red-300'
                            : 'border-black/[0.08] focus:border-royalViolet focus:ring-2 focus:ring-royalViolet/20'
                        } focus:outline-none placeholder:text-obsidian-subtle/50`}
                      />
                    </div>
                    {formErrors.name && (
                      <div className="flex items-center gap-1.5 mt-1.5 text-xs text-red-500 font-medium">
                        <AlertCircle size={13} className="flex-shrink-0" />
                        <span>{formErrors.name}</span>
                      </div>
                    )}
                  </div>

                  {/* Email Input */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-obsidian mb-1.5">
                      Email Address <span className="text-red-500 font-bold">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        value={formData.email}
                        disabled={submitStatus === 'sending'}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (formErrors.email) setFormErrors({ ...formErrors, email: undefined });
                        }}
                        placeholder="e.g. alex@creatorstudio.com"
                        className={`w-full px-4 py-3 rounded-xl text-sm bg-white/85 text-obsidian border transition-all ${
                          formErrors.email
                            ? 'border-red-400 focus:ring-2 focus:ring-red-300'
                            : 'border-black/[0.08] focus:border-royalViolet focus:ring-2 focus:ring-royalViolet/20'
                        } focus:outline-none placeholder:text-obsidian-subtle/50`}
                      />
                    </div>
                    {formErrors.email && (
                      <div className="flex items-center gap-1.5 mt-1.5 text-xs text-red-500 font-medium">
                        <AlertCircle size={13} className="flex-shrink-0" />
                        <span>{formErrors.email}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* 2. Project Category & Estimated Budget row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Custom Project Category Dropdown (6 Categories Only) */}
                  <div className="relative" ref={dropdownRef}>
                    <label className="block text-xs font-bold uppercase tracking-wider text-obsidian mb-1.5">
                      Project Category <span className="text-red-500 font-bold">*</span>
                    </label>

                    {/* Dropdown Toggle Button */}
                    <button
                      type="button"
                      aria-haspopup="listbox"
                      aria-expanded={isCategoryOpen}
                      disabled={submitStatus === 'sending'}
                      onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                      onKeyDown={handleDropdownKeyDown}
                      className={`w-full min-h-[46px] px-3.5 py-2.5 rounded-xl text-left bg-white/90 border flex items-center justify-between gap-2.5 transition-all cursor-pointer shadow-sm ${
                        formErrors.projectType
                          ? 'border-red-400 focus:ring-2 focus:ring-red-300'
                          : isCategoryOpen
                          ? 'border-royalViolet ring-2 ring-royalViolet/20 shadow-md'
                          : 'border-black/[0.08] hover:border-black/20 focus:border-royalViolet focus:ring-2 focus:ring-royalViolet/20'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-7 h-7 rounded-lg bg-royalViolet/10 text-royalViolet flex items-center justify-center flex-shrink-0">
                          <CategoryIcon size={15} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-bold text-obsidian truncate">
                            {selectedCategoryObj.name}
                          </p>
                          <p className="text-[10px] text-obsidian-subtle truncate">
                            {selectedCategoryObj.badge}
                          </p>
                        </div>
                      </div>

                      <ChevronDown
                        size={16}
                        className={`text-obsidian-subtle flex-shrink-0 transition-transform duration-200 ${
                          isCategoryOpen ? 'rotate-180 text-royalViolet' : ''
                        }`}
                      />
                    </button>

                    {formErrors.projectType && (
                      <div className="flex items-center gap-1.5 mt-1.5 text-xs text-red-500 font-medium">
                        <AlertCircle size={13} className="flex-shrink-0" />
                        <span>{formErrors.projectType}</span>
                      </div>
                    )}

                    {/* Custom Dropdown Listbox (Z-index 50, No Clipping) */}
                    {isCategoryOpen && (
                      <div
                        role="listbox"
                        tabIndex={-1}
                        className="absolute left-0 right-0 top-full mt-2 z-50 rounded-2xl bg-white/95 backdrop-blur-2xl border border-black/10 shadow-2xl p-1.5 space-y-1 animate-fadeIn overflow-hidden"
                        style={{
                          boxShadow: '0 20px 40px -15px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.05)'
                        }}
                      >
                        <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-obsidian-subtle border-b border-black/[0.05]">
                          Select Portfolio Category (6 Available)
                        </div>

                        <div className="max-h-[300px] overflow-y-auto space-y-1 pr-0.5">
                          {PROJECT_CATEGORIES.map((cat, idx) => {
                            const ItemIcon = cat.icon;
                            const isSelected = formData.projectType === cat.name;
                            const isFocused = focusedCategoryIndex === idx;

                            return (
                              <button
                                key={cat.id}
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                onClick={() => selectCategory(cat.name)}
                                onMouseEnter={() => setFocusedCategoryIndex(idx)}
                                className={`w-full text-left p-2.5 rounded-xl flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                                  isSelected
                                    ? 'bg-royalViolet/10 text-royalViolet font-bold'
                                    : isFocused
                                    ? 'bg-black/[0.04] text-obsidian'
                                    : 'text-obsidian hover:bg-black/[0.03]'
                                }`}
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <div
                                    className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                                      isSelected
                                        ? 'bg-royalViolet text-white shadow-sm'
                                        : 'bg-black/[0.04] text-obsidian-subtle'
                                    }`}
                                  >
                                    <ItemIcon size={16} />
                                  </div>
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-1.5">
                                      <p className="text-xs sm:text-sm font-bold truncate">{cat.name}</p>
                                    </div>
                                    <p className="text-[10px] text-obsidian-subtle truncate mt-0.5">
                                      {cat.description}
                                    </p>
                                  </div>
                                </div>

                                <div className="flex items-center gap-1.5 flex-shrink-0">
                                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                    isSelected
                                      ? 'bg-royalViolet/20 text-royalViolet'
                                      : 'bg-black/[0.05] text-obsidian-subtle'
                                  }`}>
                                    {cat.badge}
                                  </span>
                                  {isSelected && (
                                    <Check size={16} className="text-royalViolet flex-shrink-0" />
                                  )}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Manual INR Budget Input with ₹ Currency Prefix */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs font-bold uppercase tracking-wider text-obsidian">
                        Estimated Budget
                      </label>
                      <span className="text-[10px] font-medium text-obsidian-subtle">
                        INR (₹) Manual Input
                      </span>
                    </div>

                    <div className="relative">
                      {/* Fixed ₹ Currency Adorner */}
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none select-none">
                        <span className="text-sm font-bold text-royalViolet">
                          ₹
                        </span>
                      </div>

                      {/* Manual INR Input with Indian formatting */}
                      <input
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9,]*"
                        disabled={submitStatus === 'sending'}
                        value={formData.budget || ''}
                        onChange={handleBudgetChange}
                        placeholder="15,000"
                        className={`w-full pl-8 pr-4 min-h-[46px] py-2.5 rounded-xl text-sm font-semibold bg-white/85 text-obsidian border transition-all ${
                          formErrors.budget
                            ? 'border-red-400 focus:ring-2 focus:ring-red-300'
                            : 'border-black/[0.08] focus:border-royalViolet focus:ring-2 focus:ring-royalViolet/20'
                        } focus:outline-none placeholder:text-obsidian-subtle/40`}
                      />
                    </div>

                    {/* Quick Budget Suggestion Chips */}
                    <div className="mt-2 flex items-center gap-1.5 flex-wrap">
                      <span className="text-[10px] font-medium text-obsidian-subtle mr-1">Quick:</span>
                      {budgetPresets.map(preset => (
                        <button
                          key={preset.value}
                          type="button"
                          onClick={() => handlePresetBudgetClick(preset.value)}
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-md transition-colors ${
                            formData.budget === preset.value
                              ? 'bg-royalViolet text-white'
                              : 'bg-black/[0.04] text-obsidian hover:bg-black/[0.08]'
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>

                    {formErrors.budget && (
                      <div className="flex items-center gap-1.5 mt-1.5 text-xs text-red-500 font-medium">
                        <AlertCircle size={13} className="flex-shrink-0" />
                        <span>{formErrors.budget}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* 3. Project Details Textarea with Live Character Counter */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-obsidian">
                      Project Details & Scope <span className="text-red-500 font-bold">*</span>
                    </label>
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[11px] font-medium ${
                          formData.message.length > 4500
                            ? 'text-amber-600'
                            : formData.message.length >= 5
                            ? 'text-emerald-600'
                            : 'text-obsidian-subtle'
                        }`}
                      >
                        {formData.message.length.toLocaleString('en-IN')} / 5,000 characters
                      </span>
                    </div>
                  </div>

                  <div className="relative">
                    <textarea
                      rows={4}
                      value={formData.message}
                      disabled={submitStatus === 'sending'}
                      onChange={(e) => {
                        const val = e.target.value.slice(0, 5000);
                        setFormData({ ...formData, message: val });
                        if (formErrors.message) setFormErrors({ ...formErrors, message: undefined });
                      }}
                      placeholder="Tell me about your project, creative vision, requirements and deadline..."
                      className={`w-full px-4 py-3 min-h-[120px] rounded-xl text-sm bg-white/85 text-obsidian border transition-all ${
                        formErrors.message
                          ? 'border-red-400 focus:ring-2 focus:ring-red-300'
                          : 'border-black/[0.08] focus:border-royalViolet focus:ring-2 focus:ring-royalViolet/20'
                      } focus:outline-none placeholder:text-obsidian-subtle/50 resize-y leading-relaxed`}
                    />
                  </div>

                  <div className="mt-1 flex items-center justify-between text-[11px]">
                    {formErrors.message ? (
                      <div className="flex items-center gap-1.5 text-red-500 font-medium">
                        <AlertCircle size={13} className="flex-shrink-0" />
                        <span>{formErrors.message}</span>
                      </div>
                    ) : (
                      <p className="text-obsidian-subtle">
                        {formData.message.length < 5 ? 'Minimum 5 characters required.' : '✓ Details look great!'}
                      </p>
                    )}
                  </div>
                </div>

                {/* 4. Submit Button with Loading State & Hover Animations */}
                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <LiquidButton
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={submitStatus === 'sending'}
                    icon={
                      submitStatus === 'sending' ? (
                        <RefreshCw className="w-4 h-4 animate-spin text-royalViolet" />
                      ) : (
                        <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      )
                    }
                    iconPosition="right"
                    className="w-full sm:w-auto font-bold group"
                  >
                    {submitStatus === 'sending' ? 'Sending Enquiry...' : 'Submit Project Enquiry'}
                  </LiquidButton>

                  <div className="text-[11px] text-obsidian-subtle text-center sm:text-right flex items-center justify-center sm:justify-end gap-1.5">
                    <CheckCircle2 size={13} className="text-emerald-500 flex-shrink-0" />
                    <span>Confidential NDA • Direct response from Tushar</span>
                  </div>
                </div>
              </form>
            </LiquidGlassCard>
          </div>
        </div>
      </div>
    </section>
  );
};
