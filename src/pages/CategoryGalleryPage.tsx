import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft, Play, Sparkles, Heart, PartyPopper, Smartphone, Target,
  Mic, Bot, Film, CheckCircle2, Upload, ArrowRight, Layers, Eye, RefreshCw
} from 'lucide-react';
import { CATEGORY_SHOWCASE_DATA, CategoryShowcase, PORTFOLIO_PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { fetchPortfolio } from '../services/api';
import { BackgroundOrbs } from '../components/layout/BackgroundOrbs';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { MobileTabBar } from '../components/layout/MobileTabBar';
import { CinemaLightboxModal } from '../components/modals/CinemaLightboxModal';
import { LiquidGlassCard } from '../components/ui/LiquidGlassCard';
import { LiquidBadge } from '../components/ui/LiquidBadge';
import { LiquidButton } from '../components/ui/LiquidButton';

export const CategoryGalleryPage: React.FC = () => {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const navigate = useNavigate();

  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [activeLightboxProject, setActiveLightboxProject] = useState<Project | null>(null);

  // Resolve active category with fallback and alias handling
  const currentCat = useMemo<CategoryShowcase>(() => {
    if (!categorySlug) return CATEGORY_SHOWCASE_DATA[0];
    const slugLower = categorySlug.toLowerCase().trim();

    // 1. Direct exact match by slug or category name (takes top priority)
    const exact = CATEGORY_SHOWCASE_DATA.find(c => 
      c.slug.toLowerCase() === slugLower || c.name.toLowerCase() === slugLower
    );
    if (exact) return exact;

    // 2. AI Video Production (explicit check before any substring matching to prevent 'production' false positives)
    if (slugLower.includes('ai') || slugLower.includes('artificial') || slugLower.includes('generative')) {
      const aiMatch = CATEGORY_SHOWCASE_DATA.find(c => c.slug === 'ai-video-production');
      if (aiMatch) return aiMatch;
    }

    // 3. Producast / Product Editing (strictly exclude 'production')
    if (slugLower.includes('producast') || slugLower.includes('podcast') || (slugLower.includes('product') && !slugLower.includes('production'))) {
      const prodMatch = CATEGORY_SHOWCASE_DATA.find(c => c.slug === 'producast-video-editing');
      if (prodMatch) return prodMatch;
    }

    // 4. Other categories
    if (slugLower.includes('wedding') || slugLower.includes('event')) {
      const wedMatch = CATEGORY_SHOWCASE_DATA.find(c => c.slug === 'wedding-event-films');
      if (wedMatch) return wedMatch;
    }
    if (slugLower.includes('celebration') || slugLower.includes('birthday') || slugLower.includes('delivery')) {
      const delMatch = CATEGORY_SHOWCASE_DATA.find(c => c.slug === 'delivery-celebration-videos');
      if (delMatch) return delMatch;
    }
    if (slugLower.includes('reels') || slugLower.includes('shorts') || slugLower.includes('instagram')) {
      const reelMatch = CATEGORY_SHOWCASE_DATA.find(c => c.slug === 'instagram-reels-shorts');
      if (reelMatch) return reelMatch;
    }
    if (slugLower.includes('commercial') || slugLower.includes('brand') || slugLower.includes('ugc')) {
      const comMatch = CATEGORY_SHOWCASE_DATA.find(c => c.slug === 'commercial-brand-ads-ugc');
      if (comMatch) return comMatch;
    }

    return CATEGORY_SHOWCASE_DATA[0];
  }, [categorySlug]);

  // Scroll to top on category change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [categorySlug]);

  // Fetch live video entries for this specific category
  useEffect(() => {
    let isMounted = true;
    async function loadCategoryVideos() {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchPortfolio(currentCat.name);
        if (isMounted && data && data.projects) {
          const catLower = currentCat.name.toLowerCase().trim();
          let filtered = data.projects.filter(p => {
            const pCat = (p.category || p.primaryCategory || '').toLowerCase().trim();
            if (pCat === catLower) return true;
            if (catLower.includes('ai')) return pCat.includes('ai');
            if (catLower.includes('wedding')) return pCat.includes('wedding');
            if (catLower.includes('celebration') || catLower.includes('delivery') || catLower.includes('birthday')) {
              return pCat.includes('delivery') || pCat.includes('celebration') || pCat.includes('birthday');
            }
            if (catLower.includes('reels') || catLower.includes('shorts') || catLower.includes('instagram')) {
              return pCat.includes('reels') || pCat.includes('shorts') || pCat.includes('instagram');
            }
            if (catLower.includes('commercial') || catLower.includes('ugc') || catLower.includes('brand')) {
              return pCat.includes('commercial') || pCat.includes('ugc') || pCat.includes('brand');
            }
            if (catLower.includes('producast') || (catLower.includes('product') && !catLower.includes('production'))) {
              return pCat.includes('producast') || (pCat.includes('product') && !pCat.includes('production'));
            }
            return false;
          });

          // Fallback guarantee: if API returned 0, populate with verified cached projects from PORTFOLIO_PROJECTS
          if (filtered.length === 0) {
            const staticProjects = PORTFOLIO_PROJECTS.filter(p => {
              const pCat = (p.category || p.primaryCategory || '').toLowerCase().trim();
              if (pCat === catLower) return true;
              if (catLower.includes('ai')) return pCat.includes('ai');
              if (catLower.includes('wedding')) return pCat.includes('wedding');
              if (catLower.includes('celebration') || catLower.includes('delivery') || catLower.includes('birthday')) {
                return pCat.includes('delivery') || pCat.includes('celebration') || pCat.includes('birthday');
              }
              if (catLower.includes('reels') || catLower.includes('shorts') || catLower.includes('instagram')) {
                return pCat.includes('reels') || pCat.includes('shorts') || pCat.includes('instagram');
              }
              if (catLower.includes('commercial') || catLower.includes('ugc') || catLower.includes('brand')) {
                return pCat.includes('commercial') || pCat.includes('ugc') || pCat.includes('brand');
              }
              if (catLower.includes('producast') || (catLower.includes('product') && !catLower.includes('production'))) {
                return pCat.includes('producast') || (pCat.includes('product') && !pCat.includes('production'));
              }
              return false;
            });
            if (staticProjects.length > 0) {
              filtered = staticProjects;
            }
          }

          setProjects(filtered);
        }
      } catch (err: any) {
        if (isMounted) {
          console.warn('Failed to load portfolio videos:', err);
          const catLower = currentCat.name.toLowerCase().trim();
          const fallback = PORTFOLIO_PROJECTS.filter(p => {
            const pCat = (p.category || p.primaryCategory || '').toLowerCase().trim();
            if (pCat === catLower) return true;
            if (catLower.includes('ai')) return pCat.includes('ai');
            if (catLower.includes('wedding')) return pCat.includes('wedding');
            if (catLower.includes('celebration') || catLower.includes('delivery') || catLower.includes('birthday')) {
              return pCat.includes('delivery') || pCat.includes('celebration') || pCat.includes('birthday');
            }
            if (catLower.includes('reels') || catLower.includes('shorts') || catLower.includes('instagram')) {
              return pCat.includes('reels') || pCat.includes('shorts') || pCat.includes('instagram');
            }
            if (catLower.includes('commercial') || catLower.includes('ugc') || catLower.includes('brand')) {
              return pCat.includes('commercial') || pCat.includes('ugc') || pCat.includes('brand');
            }
            if (catLower.includes('producast') || (catLower.includes('product') && !catLower.includes('production'))) {
              return pCat.includes('producast') || (pCat.includes('product') && !pCat.includes('production'));
            }
            return false;
          });
          setProjects(fallback);
          if (fallback.length === 0) {
            setError('Could not load videos for this category.');
          }
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadCategoryVideos();
    return () => { isMounted = false; };
  }, [currentCat.name]);

  // Category Icon helper
  const getCategoryIcon = (categoryName: string) => {
    switch (categoryName) {
      case 'Wedding & Event Films':
        return <Heart className="w-5 h-5 text-rose-500 fill-rose-500/20" />;
      case 'Delivery & Celebration Videos':
        return <PartyPopper className="w-5 h-5 text-amber-500" />;
      case 'Instagram Reels & Shorts':
        return <Smartphone className="w-5 h-5 text-royalViolet" />;
      case 'Commercial & Brand Ads (UGC)':
        return <Target className="w-5 h-5 text-electricBlue" />;
      case 'Producast Video Editing':
        return <Mic className="w-5 h-5 text-emerald-500" />;
      case 'AI Video Production':
        return <Bot className="w-5 h-5 text-fuchsia-500" />;
      default:
        return <Film className="w-5 h-5 text-royalViolet" />;
    }
  };

  const isDriveSynced =
    currentCat.name === 'Wedding & Event Films' ||
    currentCat.name === 'Delivery & Celebration Videos' ||
    currentCat.name === 'Commercial & Brand Ads (UGC)' ||
    currentCat.name === 'Instagram Reels & Shorts' ||
    currentCat.name === 'AI Video Production';

  // Back to Main Portfolio handler
  const handleBackToPortfolio = () => {
    navigate('/#portfolio');
    setTimeout(() => {
      const el = document.getElementById('portfolio');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="relative min-h-screen text-obsidian bg-studio-alabaster selection:bg-royalViolet/20 selection:text-royalViolet">
      {/* Spatial Gradient Orbs */}
      <BackgroundOrbs />

      {/* Floating Navigation */}
      <Navbar />

      <main className="relative z-10 pt-28 sm:pt-36 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        {/* Top Breadcrumb & Back Navigation Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleBackToPortfolio}
            className="group inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold text-obsidian liquid-glass hover:bg-white transition-all shadow-sm cursor-pointer select-none"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            <span>Back to Portfolio</span>
          </button>

          {/* Breadcrumb Path */}
          <div className="flex items-center gap-2 text-xs font-mono text-obsidian-subtle">
            <Link to="/#portfolio" className="hover:text-royalViolet transition-colors">Portfolio</Link>
            <span>/</span>
            <span className="text-obsidian font-bold">{currentCat.name}</span>
          </div>
        </div>

        {/* Category Header Showcase Card */}
        <LiquidGlassCard
          variant="elevated"
          className="p-6 sm:p-8 md:p-10 border border-white relative overflow-hidden space-y-6"
        >
          {/* Ambient Category Gradient Accent */}
          <div className={`absolute top-0 right-0 w-80 h-80 bg-gradient-to-br ${currentCat.gradientOverlay} rounded-full blur-3xl pointer-events-none -mr-20 -mt-20`} />

          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-mono font-bold tracking-wider uppercase px-2.5 py-1 rounded-full bg-royalViolet/10 text-royalViolet border border-royalViolet/20">
                  {currentCat.badge}
                </span>

                {isDriveSynced && (
                  <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                    Google Drive Synced
                  </span>
                )}

                <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-black/[0.04] text-obsidian/75">
                  {isLoading ? 'Checking Videos...' : `${projects.length} ${projects.length === 1 ? 'Video' : 'Videos'} Live`}
                </span>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl liquid-glass flex items-center justify-center shadow-liquid-sm border border-white flex-shrink-0">
                  {getCategoryIcon(currentCat.name)}
                </div>
                <div>
                  <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-obsidian tracking-tight">
                    {currentCat.name}
                  </h1>
                  <p className="text-xs sm:text-sm font-semibold text-royalViolet mt-0.5">
                    {currentCat.tagline}
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-obsidian-subtle leading-relaxed">
                {currentCat.description}
              </p>
            </div>

            {/* Production Deliverables & Specs Column */}
            <div className="flex-shrink-0 w-full lg:w-72 p-4 sm:p-5 rounded-2xl bg-white/70 border border-black/[0.05] space-y-2.5 shadow-sm">
              <p className="text-[10px] font-mono font-bold uppercase text-obsidian">
                Production Deliverables:
              </p>
              <div className="space-y-1.5">
                {currentCat.deliverables.map(d => (
                  <div key={d} className="flex items-center gap-2 text-xs text-obsidian/85">
                    <CheckCircle2 size={13} className="text-emerald-500 flex-shrink-0" />
                    <span>{d}</span>
                  </div>
                ))}
              </div>
              <div className="pt-2 border-t border-black/[0.05] text-[10px] font-mono text-obsidian-subtle">
                Tools: {currentCat.tools.join(', ')}
              </div>
            </div>
          </div>
        </LiquidGlassCard>

        {/* Interactive Category Switcher Pills */}
        <div className="space-y-3 relative z-20 pointer-events-auto">
          <div className="flex items-center justify-between text-xs font-bold text-obsidian-subtle uppercase tracking-wider">
            <span>Explore Other Categories</span>
            <span className="font-mono text-[10px]">6 Disciplines</span>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap md:flex-wrap lg:flex-nowrap items-center gap-2.5 overflow-x-auto no-scrollbar py-1.5 touch-pan-x">
            {CATEGORY_SHOWCASE_DATA.map((cat) => {
              const isSelected = cat.slug === currentCat.slug || cat.name.toLowerCase() === currentCat.name.toLowerCase();
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    navigate(`/portfolio/${cat.slug}`);
                  }}
                  className={`relative z-20 pointer-events-auto px-4 py-2.5 rounded-full text-xs font-bold tracking-wide whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center gap-2 select-none active:scale-95 ${
                    isSelected
                      ? 'bg-obsidian text-white shadow-pill scale-[1.02] border border-white/20 ring-2 ring-royalViolet/40'
                      : 'liquid-glass text-obsidian hover:bg-white hover:scale-102 hover:shadow-sm'
                  }`}
                >
                  <span className="opacity-90 flex-shrink-0">{getCategoryIcon(cat.name)}</span>
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* DEDICATED CATEGORY VIDEO GALLERY GRID                                     */}
        {/* ========================================================================= */}
        <section className="space-y-6">
          <div className="flex items-center justify-between border-b border-black/[0.06] pb-3">
            <h2 className="text-lg sm:text-xl font-black text-obsidian tracking-tight flex items-center gap-2">
              <Film size={18} className="text-royalViolet" />
              <span>{currentCat.name} Master Gallery</span>
            </h2>

            <span className="text-xs font-mono text-obsidian-subtle">
              {isLoading ? 'Loading master streams...' : `Showing all ${projects.length} videos`}
            </span>
          </div>

          {/* Loading Skeleton */}
          {isLoading ? (
            <div className="p-16 text-center rounded-3xl liquid-glass border border-white space-y-3">
              <RefreshCw className="w-8 h-8 text-royalViolet animate-spin mx-auto" />
              <p className="text-xs font-bold text-obsidian">Loading video gallery...</p>
              <p className="text-[11px] text-obsidian-subtle">Fetching high-resolution master streams from Google Drive</p>
            </div>
          ) : projects.length > 0 ? (
            /* Videos Grid (Dynamic ratio preservation) */
            <div className={`grid ${
              isDriveSynced && (currentCat.slug === 'instagram-reels-shorts')
                ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6'
                : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8'
            }`}>
              {projects.map((project) => {
                const isPortrait =
                  project.aspectRatio === '9:16' ||
                  project.aspectRatio === '4:5' ||
                  (project as any).orientation === 'portrait';

                return (
                  <div
                    key={project.id}
                    onClick={() => setActiveLightboxProject(project)}
                    className="group cursor-pointer"
                  >
                    <LiquidGlassCard
                      variant="elevated"
                      hoverEffect
                      className="p-3 sm:p-4 border border-white/95 h-full flex flex-col justify-between"
                    >
                      <div>
                        {/* Thumbnail with Dynamic Aspect Ratio */}
                        <div className={`relative ${
                          isPortrait ? 'aspect-[9/16] max-h-[420px]' : 'aspect-video'
                        } rounded-2xl overflow-hidden bg-obsidian mb-3 shadow-sm flex items-center justify-center`}>
                          <img
                            src={project.thumbnail}
                            alt={project.title}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              const target = e.currentTarget;
                              const fid = project.fileId || (project.fileIds && project.fileIds[0]);
                              if (fid && !target.src.includes(`/api/drive/thumbnail/`)) {
                                target.src = `/api/drive/thumbnail/${fid}`;
                              } else if (fid && !target.src.includes('lh3.googleusercontent.com')) {
                                target.src = `https://lh3.googleusercontent.com/d/${fid}=w1280`;
                              }
                            }}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                          {/* Center Play Button Overlay */}
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full liquid-glass-elevated flex items-center justify-center text-obsidian group-hover:scale-115 group-hover:bg-white shadow-liquid-hover transition-all duration-300 border border-white">
                              <Play className="w-5 h-5 fill-obsidian text-obsidian ml-0.5" />
                            </div>
                          </div>

                          {/* Top-Left Ratio Badge */}
                          <div className="absolute top-2.5 left-2.5">
                            <span className="px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wider uppercase bg-white/90 text-obsidian shadow-sm backdrop-blur-md">
                              {project.aspectRatio === '4:5' ? '4:5 Reel' : isPortrait ? '9:16 Reel' : project.aspectRatio === '1:1' ? '1:1 Square' : '16:9 Cinema'}
                            </span>
                          </div>

                          {/* Top-Right Duration Badge */}
                          {project.duration && (
                            <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md text-[9px] font-mono font-medium bg-black/60 text-white backdrop-blur-md">
                              {project.duration}
                            </div>
                          )}

                          {/* Bottom Tech Overlay */}
                          <div className="absolute bottom-2 inset-x-2.5 flex items-center justify-between text-white/90 text-[9px] font-mono">
                            <span>{project.resolution || '4K UHD'}</span>
                            <span>{project.fps || '60 FPS'}</span>
                          </div>
                        </div>

                        {/* Video Title & Description */}
                        <h3 className="text-sm sm:text-base font-bold text-obsidian group-hover:text-royalViolet transition-colors line-clamp-1">
                          {project.title}
                        </h3>
                        <p className="text-xs text-obsidian-subtle line-clamp-2 mt-1 leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      {/* Card Footer: Play CTA */}
                      <div className="mt-4 pt-3 border-t border-black/[0.05] flex items-center justify-between text-xs font-bold text-royalViolet">
                        <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                          <span>Play Film</span>
                          <Play size={10} className="fill-royalViolet" />
                        </span>
                        <span className="text-[10px] font-mono text-obsidian-subtle">
                          In-Page Player
                        </span>
                      </div>
                    </LiquidGlassCard>
                  </div>
                );
              })}
            </div>
          ) : (
            /* Empty State: Projects Coming Soon */
            <LiquidGlassCard
              variant="elevated"
              className="p-10 sm:p-14 border border-white text-center space-y-4 max-w-2xl mx-auto"
            >
              <div className="w-16 h-16 rounded-3xl liquid-glass flex items-center justify-center mx-auto text-royalViolet shadow-liquid">
                {getCategoryIcon(currentCat.name)}
              </div>
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-royalViolet/10 text-royalViolet border border-royalViolet/20">
                  <Sparkles size={12} />
                  <span>Projects Coming Soon</span>
                </div>
                <h3 className="text-2xl font-black text-obsidian tracking-tight">
                  {currentCat.name} Showcase Coming Soon
                </h3>
                <p className="text-xs sm:text-sm text-obsidian-subtle leading-relaxed max-w-md mx-auto">
                  Master video cuts for <strong>{currentCat.name}</strong> are currently in post-production. Get in touch for custom bookings or inquiries.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
                <a
                  href="/#contact"
                  className="px-6 py-2.5 rounded-full text-xs font-bold bg-obsidian text-white shadow-pill hover:bg-black/85 transition-all flex items-center gap-2"
                >
                  <span>Book {currentCat.name}</span>
                  <ArrowRight size={14} />
                </a>
                <Link
                  to="/"
                  className="px-6 py-2.5 rounded-full text-xs font-bold text-obsidian liquid-glass hover:bg-white transition-all shadow-liquid-sm"
                >
                  Explore All Categories
                </Link>
              </div>
            </LiquidGlassCard>
          )}
        </section>

        {/* Bottom Navigation & CTA */}
        <div className="pt-8 border-t border-black/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleBackToPortfolio}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-obsidian liquid-glass hover:bg-white transition-all shadow-sm cursor-pointer"
          >
            <ArrowLeft size={16} />
            <span>Back to All Categories</span>
          </button>

          <a
            href="/#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-obsidian hover:bg-black/85 transition-all shadow-pill"
          >
            <span>Request Custom {currentCat.name} Edit</span>
            <ArrowRight size={14} />
          </a>
        </div>
      </main>

      {/* Footer & Mobile Navigation */}
      <Footer />
      <MobileTabBar />

      {/* In-Page Cinema Lightbox Video Player */}
      <CinemaLightboxModal
        project={activeLightboxProject}
        onClose={() => setActiveLightboxProject(null)}
        onRequestSimilarEdit={(_title) => {
          setActiveLightboxProject(null);
          navigate('/#contact');
        }}
      />
    </div>
  );
};
