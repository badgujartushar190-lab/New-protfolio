import React, { useState, useEffect } from 'react';
import { Mail, Phone, Instagram, Send, CheckCircle2, AlertCircle, ArrowUpRight, MessageSquare, Clock } from 'lucide-react';
import { BRAND } from '../../data/portfolioData';
import { ContactFormData } from '../../types';
import { LiquidGlassCard } from '../ui/LiquidGlassCard';
import { LiquidBadge } from '../ui/LiquidBadge';
import { LiquidButton } from '../ui/LiquidButton';
import { submitEnquiryApi } from '../../services/api';

interface ContactProps {
  initialProjectType?: string;
}

export const Contact: React.FC<ContactProps> = ({ initialProjectType }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    projectType: 'Video Editing',
    budget: '$500 - $1,500',
    message: ''
  });

  const [formErrors, setFormErrors] = useState<Partial<ContactFormData>>({});
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    if (initialProjectType) {
      setFormData(prev => ({ ...prev, projectType: initialProjectType }));
    }
  }, [initialProjectType]);

  const validate = (): boolean => {
    const errors: Partial<ContactFormData> = {};
    if (!formData.name.trim()) errors.name = 'Please enter your name';
    if (!formData.email.trim()) {
      errors.email = 'Please enter your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) errors.message = 'Please share a brief note about your project';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitStatus('sending');

    try {
      // 1. Try our live backend REST API first
      const result = await submitEnquiryApi(formData);
      setSubmitStatus('success');
      setStatusMessage(result.message || 'Your inquiry was recorded into the TUSHA.FX database! Expect a reply within 24 hours.');
      setFormData({
        name: '',
        email: '',
        projectType: 'Video Editing',
        budget: '$500 - $1,500',
        message: ''
      });
    } catch (apiErr) {
      console.warn('Backend API submission failed, attempting Formspree / direct mail fallback:', apiErr);

      try {
        // 2. Direct Formspree fallback
        const response = await fetch('https://formspree.io/f/xojbakqv', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(formData)
        });

        if (!response.ok) throw new Error(`Formspree returned ${response.status}`);

        setSubmitStatus('success');
        setStatusMessage('Thank you! Your inquiry was sent to Tushar via backup gateway. Expect a reply within 24 hours.');
        setFormData({
          name: '',
          email: '',
          projectType: 'Video Editing',
          budget: '$500 - $1,500',
          message: ''
        });
      } catch (formspreeErr) {
        console.warn('Formspree also unreachable, falling back to local mail client:', formspreeErr);

        // 3. Graceful fallback to mailto
        const subject = encodeURIComponent(`🎬 New Inquiry: ${formData.projectType} from ${formData.name}`);
        const body = encodeURIComponent(
          `Hi Tushar,\n\nI want to discuss a new video editing / motion graphics project.\n\n👤 Name: ${formData.name}\n📧 Email: ${formData.email}\n🎯 Project Type: ${formData.projectType}\n💰 Budget Range: ${formData.budget}\n\n💬 Message:\n${formData.message}\n\n----\nSent via TUSHA.FX Portfolio`
        );
        window.open(`mailto:${BRAND.email}?subject=${subject}&body=${body}`, '_blank');

        setSubmitStatus('success');
        setStatusMessage('Mail client opened! You can also WhatsApp directly for instant responses.');
      }
    } finally {
      setTimeout(() => {
        setSubmitStatus('idle');
      }, 7000);
    }
  };

  return (
    <section id="contact" className="relative py-20 md:py-28 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2">
            <LiquidBadge variant="violet" size="sm">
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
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
                <Clock size={14} className="text-royalViolet" />
                <span>Working hours: Mon – Sat • Available for Worldwide Remote Editing</span>
              </div>
            </LiquidGlassCard>
          </div>

          {/* Right Column: Interactive Liquid Glass Enquiry Form */}
          <div className="lg:col-span-7">
            <LiquidGlassCard variant="elevated" className="p-6 sm:p-8 border border-white">
              <h3 className="text-xl font-bold text-obsidian mb-1">Send a Project Enquiry</h3>
              <p className="text-xs text-obsidian-subtle mb-6">Fill in the details below to receive a custom quote and timeline.</p>

              {submitStatus === 'success' && (
                <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Inquiry Sent Successfully!</p>
                    <p className="mt-0.5">{statusMessage}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name Input */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-obsidian mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Rivera"
                      className={`w-full px-4 py-2.5 rounded-xl text-sm bg-white/80 border ${
                        formErrors.name ? 'border-red-400' : 'border-black/[0.08]'
                      } focus:outline-none focus:ring-2 focus:ring-royalViolet/40 focus:border-royalViolet transition-all`}
                    />
                    {formErrors.name && (
                      <p className="text-[11px] text-red-500 mt-1">{formErrors.name}</p>
                    )}
                  </div>

                  {/* Email Input */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-obsidian mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. alex@creatorstudio.com"
                      className={`w-full px-4 py-2.5 rounded-xl text-sm bg-white/80 border ${
                        formErrors.email ? 'border-red-400' : 'border-black/[0.08]'
                      } focus:outline-none focus:ring-2 focus:ring-royalViolet/40 focus:border-royalViolet transition-all`}
                    />
                    {formErrors.email && (
                      <p className="text-[11px] text-red-500 mt-1">{formErrors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Project Type Dropdown */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-obsidian mb-1.5">
                      Project Category
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl text-sm bg-white/80 border border-black/[0.08] focus:outline-none focus:ring-2 focus:ring-royalViolet/40 focus:border-royalViolet transition-all font-medium text-obsidian cursor-pointer"
                    >
                      <option value="Video Editing">Video Editing (Commercial / Narrative)</option>
                      <option value="Cinematic Reels">Cinematic Reels & Vertical Shorts</option>
                      <option value="Motion Graphics">Motion Graphics & 3D Title Sequences</option>
                      <option value="Promotional Videos">Promotional Commercial / Product Ad</option>
                      <option value="Wedding Films">Wedding Film & Teaser Highlights</option>
                      <option value="Web Development">Web Development (10% Focus)</option>
                      <option value="Custom Enterprise">Custom Enterprise Retainer</option>
                    </select>
                  </div>

                  {/* Budget Selector */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-obsidian mb-1.5">
                      Estimated Budget
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl text-sm bg-white/80 border border-black/[0.08] focus:outline-none focus:ring-2 focus:ring-royalViolet/40 focus:border-royalViolet transition-all font-medium text-obsidian cursor-pointer"
                    >
                      <option value="$250 - $500">&lt; $500 (Starter Cut / Reel)</option>
                      <option value="$500 - $1,500">$500 – $1,500 (Creator / Commercial)</option>
                      <option value="$1,500 - $3,000">$1,500 – $3,000 (Wedding / Full Feature)</option>
                      <option value="$3,000+">$3,000+ (Monthly Retainer / Agency)</option>
                    </select>
                  </div>
                </div>

                {/* Message Input */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-obsidian mb-1.5">
                    Project Details & Scope *
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your footage, expected turnaround, target platform, or reference videos you love..."
                    className={`w-full px-4 py-2.5 rounded-xl text-sm bg-white/80 border ${
                      formErrors.message ? 'border-red-400' : 'border-black/[0.08]'
                    } focus:outline-none focus:ring-2 focus:ring-royalViolet/40 focus:border-royalViolet transition-all resize-none`}
                  />
                  {formErrors.message && (
                    <p className="text-[11px] text-red-500 mt-1">{formErrors.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <LiquidButton
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={submitStatus === 'sending'}
                    icon={<Send className="w-4 h-4" />}
                    iconPosition="right"
                    className="w-full sm:w-auto"
                  >
                    {submitStatus === 'sending' ? 'Sending Inquiry...' : 'Submit Project Inquiry'}
                  </LiquidButton>
                </div>
              </form>
            </LiquidGlassCard>
          </div>
        </div>
      </div>
    </section>
  );
};
