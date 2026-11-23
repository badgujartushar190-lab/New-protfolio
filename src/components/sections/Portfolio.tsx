import React, { useState, useEffect } from 'react';
import { 
  Play, Sparkles, Filter, Clock, Eye, Layers, RefreshCw, Film, 
  ArrowRight, ArrowLeft, Heart, PartyPopper, Smartphone, Target, 
  Mic, Bot, CheckCircle2, Sliders, Calendar, Upload 
} from 'lucide-react';
import { PORTFOLIO_PROJECTS, PORTFOLIO_CATEGORIES, CATEGORY_SHOWCASE_DATA, CategoryShowcase } from '../../data/portfolioData';
import { Project } from '../../types';
import { LiquidGlassCard } from '../ui/LiquidGlassCard';
import { LiquidBadge } from '../ui/LiquidBadge';
import { fetchPortfolio, fetchCategories } from '../../services/api';

interface PortfolioProps {
  onOpenProject: (project: Project) => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({ onOpenProject }) => {
  const [activeCategory, setActiveCategory] = useState<string>("All Projects");
  const [projects, setProjects] = useState<Project[]>(PORTFOLIO_PROJECTS);
  const [categories, setCategories] = useState<string[]>([...PORTFOLIO_CATEGORIES]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch live categories from backend API on mount
  useEffect(() => {
    async function loadCategories() {
      try {
        const catData = await fetchCategories();
        if (catData && catData.length > 0) {
          const names = ['All Projects', ...catData.map(c => c.name)];
          setCategories([...new Set(names)]);
        } else {
          setCategories([...PORTFOLIO_CATEGORIES]);
        }
      } catch (err) {
        setCategories([...PORTFOLIO_CATEGORIES]);
      }
    }
    loadCategories();
  }, []);

  // Fetch live portfolio projects on category change
  useEffect(() => {
    let isMounted = true;
    async function loadPortfolio() {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchPortfolio(activeCategory);
        if (isMounted && data && data.projects) {
          setProjects(data.projects);
        }
      } catch (err: any) {
        if (isMounted) {
          console.warn('Falling back to local projects data:', err);
          setProjects(PORTFOLIO_PROJECTS);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadPortfolio();
    return () => { isMounted = false; };
  }, [activeCategory]);

  // Helper to get Category Icon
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

  // Helper to filter projects by category
  const getCategoryProjects = (catName: string) => {
    return projects.filter(
      p => p.category === catName || p.primaryCategory === catName
    );
  };

  return (
    <section id="portfolio" className="relative py-20 md:py-28 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2">
            <LiquidBadge variant="violet" size="sm">
              LIVE PORTFOLIO SHOWCASE
            </LiquidBadge>
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-obsidian tracking-tight">
            Curated Visual Works <br />
            <span className="bg-gradient-to-r from-obsidian via-royalViolet to-electricBlue bg-clip-text text-transparent">
              & Motion Productions
            </span>
          </h2>

          <p className="text-base sm:text-lg text-obsidian-subtle leading-relaxed">
            Explore 6 specialized editing categories. Master cuts stream directly inside the high-resolution Cinema Player with native aspect ratio playback.
          </p>
        </div>

        {/* Interactive Category Filter Pills (Horizontal Scrollable on iOS & Mobile) */}
        <div className="relative mb-12">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-2 px-1 -mx-2 sm:mx-0 sm:justify-center">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              const catProjectsCount = cat === "All Projects" ? projects.length : getCategoryProjects(cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap transition-all duration-200 cursor-pointer select-none min-h-[44px] flex items-center justify-center gap-2 ${
                    isActive
                      ? 'bg-obsidian text-white shadow-pill scale-[1.02] border border-white/20'
                      : 'liquid-glass text-obsidian/75 hover:text-obsidian hover:bg-white shadow-liquid-sm'
                  }`}
                >
                  {cat !== "All Projects" && (
                    <span className="opacity-90">{getCategoryIcon(cat)}</span>
                  )}
                  <span>{cat}</span>
                  {catProjectsCount > 0 && (
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${isActive ? 'bg-white/20 text-white' : 'bg-black/5 text-obsidian font-bold'}`}>
                      {catProjectsCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* VIEW 1: ALL PROJECTS — 6 CATEGORY SHOWCASE CARDS + DEDICATED SECTIONS    */}
        {/* ========================================================================= */}
        {activeCategory === "All Projects" && (
          <div className="space-y-16">
            
            {/* 6 Premium Category Overview Cards */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-obsidian tracking-tight">
                    Portfolio Categories
                  </h3>
                  <p className="text-xs sm:text-sm text-obsidian-subtle">
                    Click any category to filter projects or explore dedicated production specs.
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-royalViolet px-3 py-1 rounded-full liquid-glass border border-white/80">
                  6 SPECIALIZED DISCIPLINES
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {CATEGORY_SHOWCASE_DATA.map((cat) => {
                  const catProjects = getCategoryProjects(cat.name);
                  return (
                    <div
                      key={cat.slug}
                      onClick={() => setActiveCategory(cat.name)}
                      className="group cursor-pointer"
                    >
                      <LiquidGlassCard
                        variant="elevated"
                        hoverEffect
                        className="p-6 sm:p-7 border border-white h-full flex flex-col justify-between relative overflow-hidden transition-all duration-300"
                      >
                        {/* Ambient category gradient overlay */}
                        <div className={`absolute top-0 right-0 w-44 h-44 bg-gradient-to-br ${cat.gradientOverlay} rounded-full blur-2xl pointer-events-none -mr-10 -mt-10`} />

                        <div>
                          {/* Top Row: Icon & Category Badge */}
                          <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 rounded-2xl liquid-glass flex items-center justify-center shadow-liquid-sm group-hover:scale-110 group-hover:bg-white transition-all duration-300 border border-white">
                              {getCategoryIcon(cat.name)}
                            </div>
                            <span className="text-[10px] font-mono font-bold tracking-wider uppercase px-2.5 py-1 rounded-full bg-black/[0.04] text-obsidian/80 border border-black/[0.06]">
                              {cat.badge}
                            </span>
                          </div>

                          {/* Category Title & Tagline */}
                          <h4 className="text-xl font-black text-obsidian group-hover:text-royalViolet transition-colors tracking-tight">
                            {cat.name}
                          </h4>
                          <p className="text-xs font-semibold text-royalViolet mt-1">
                            {cat.tagline}
                          </p>

                          {/* Craft Description */}
                          <p className="text-xs text-obsidian-subtle leading-relaxed mt-3">
                            {cat.description}
                          </p>

                          {/* Deliverables Checklist */}
                          <div className="mt-4 pt-3 border-t border-black/[0.05] space-y-1.5">
                            {cat.deliverables.slice(0, 3).map((item) => (
                              <div key={item} className="flex items-center gap-2 text-[11px] text-obsidian/75">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                                <span>{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Card Footer: Project Status & CTA */}
                        <div className="mt-6 pt-4 border-t border-black/[0.05] flex items-center justify-between">
                          {catProjects.length > 0 ? (
                            <span className="text-xs font-mono font-bold text-emerald-600 flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                              {catProjects.length} {catProjects.length === 1 ? 'Project Live' : 'Projects Live'}
                            </span>
                          ) : (
                            <span className="text-xs font-mono font-semibold text-obsidian-muted flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-royalViolet/50" />
                              Projects Coming Soon
                            </span>
                          )}

                          <span className="text-xs font-bold text-royalViolet flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                            <span>Explore</span>
                            <ArrowRight size={14} />
                          </span>
                        </div>
                      </LiquidGlassCard>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Dedicated Category Project Showcases */}
            <div className="space-y-16">
              {CATEGORY_SHOWCASE_DATA.map((cat) => {
                const catProjects = getCategoryProjects(cat.name);
                const isDriveSynced = 
                  cat.name === 'Wedding & Event Films' || 
                  cat.name === 'Delivery & Celebration Videos' ||
                  cat.name === 'Commercial & Brand Ads (UGC)' ||
                  cat.name === 'Instagram Reels & Shorts';

                return (
                  <div key={cat.slug} id={`category-${cat.slug}`} className="space-y-6 pt-6">
                    {/* Category Subsection Header */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-black/[0.06] pb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl liquid-glass flex items-center justify-center border border-white">
                          {getCategoryIcon(cat.name)}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-xl sm:text-2xl font-black text-obsidian tracking-tight">
                              {cat.name}
                            </h3>
                            <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full bg-royalViolet/10 text-royalViolet">
                              {cat.badge}
                            </span>
                            {isDriveSynced && (
                              <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                                Google Drive Synced
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-obsidian-subtle mt-0.5">
                            {cat.tagline}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono text-obsidian-subtle">
                          Tools: {cat.tools.join(', ')}
                        </span>
                      </div>
                    </div>

                    {/* If Category Has Projects: Render Live Video Cards */}
                    {catProjects.length > 0 ? (
                      <div className={`grid ${
                        isDriveSynced 
                          ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6' 
                          : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8'
                      }`}>
                        {catProjects.map((project) => {
                          const isPortrait = project.aspectRatio === '9:16' || project.aspectRatio === '4:5' || (project as any).orientation === 'portrait';

                          return (
                            <div
                              key={project.id}
                              onClick={() => onOpenProject(project)}
                              className={`group cursor-pointer ${isPortrait ? '' : 'sm:col-span-2'}`}
                            >
                              <LiquidGlassCard
                                variant="elevated"
                                hoverEffect
                                className="p-3 sm:p-3.5 border border-white/95 h-full flex flex-col justify-between"
                              >
                                <div className={`relative ${
                                  isPortrait ? 'aspect-[9/16] max-h-[380px]' : 'aspect-video'
                                } rounded-2xl overflow-hidden bg-obsidian mb-3 shadow-sm flex items-center justify-center`}>
                                  <img
                                    src={project.thumbnail}
                                    alt={project.title}
                                    loading="lazy"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                                  <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full liquid-glass-elevated flex items-center justify-center text-obsidian group-hover:scale-115 group-hover:bg-white shadow-liquid-hover transition-all duration-300 border border-white">
                                      <Play className="w-5 h-5 fill-obsidian text-obsidian ml-0.5" />
                                    </div>
                                  </div>
                                  <div className="absolute top-2.5 left-2.5">
                                    <span className="px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wider uppercase bg-white/90 text-obsidian shadow-sm backdrop-blur-md">
                                      {project.aspectRatio === '4:5' ? '4:5 Reel' : isPortrait ? '9:16 Reel' : project.aspectRatio === '1:1' ? '1:1 Square' : '16:9'}
                                    </span>
                                  </div>
                                  {project.duration && (
                                    <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md text-[9px] font-mono font-medium bg-black/60 text-white backdrop-blur-md">
                                      {project.duration}
                                    </div>
                                  )}
                                  <div className="absolute bottom-2 inset-x-2.5 flex items-center justify-between text-white/90 text-[9px] font-mono">
                                    <span>{project.resolution || '4K UHD'}</span>
                                    <span>{project.fps || '60 FPS'}</span>
                                  </div>
                                </div>
                                <h4 className="text-sm sm:text-base font-bold text-obsidian group-hover:text-royalViolet transition-colors line-clamp-1">
                                  {project.title}
                                </h4>
                                <p className="text-xs text-obsidian-subtle line-clamp-2 mt-1">
                                  {project.description}
                                </p>
                              </LiquidGlassCard>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      /* Category Dedicated Coming Soon State */
                      <LiquidGlassCard
                        variant="elevated"
                        className="p-8 sm:p-10 border border-white text-center space-y-4"
                      >
                        <div className="w-14 h-14 rounded-2xl liquid-glass flex items-center justify-center mx-auto text-royalViolet shadow-liquid-sm">
                          {getCategoryIcon(cat.name)}
                        </div>
                        <div className="space-y-1.5 max-w-lg mx-auto">
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-royalViolet/10 text-royalViolet border border-royalViolet/20">
                            <Sparkles size={12} />
                            <span>Post-Production in Progress</span>
                          </div>
                          <h4 className="text-xl font-bold text-obsidian">
                            Projects Coming Soon
                          </h4>
                          <p className="text-xs sm:text-sm text-obsidian-subtle leading-relaxed">
                            Master cuts and client showcase reels for <strong>{cat.name}</strong> are currently in post-production. Projects uploaded via the Admin Dashboard will automatically appear here.
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                          <a
                            href="/admin"
                            className="px-5 py-2 rounded-full text-xs font-bold bg-obsidian text-white shadow-pill hover:bg-black/85 transition-all flex items-center gap-2"
                          >
                            <Upload size={13} />
                            <span>Add Project via Admin</span>
                          </a>
                          <a
                            href={`#contact`}
                            className="px-5 py-2 rounded-full text-xs font-bold text-obsidian liquid-glass hover:bg-white transition-all shadow-liquid-sm"
                          >
                            Inquire for {cat.name}
                          </a>
                        </div>
                      </LiquidGlassCard>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* VIEW 2: SINGLE FILTERED CATEGORY SHOWCASE                                */}
        {/* ========================================================================= */}
        {activeCategory !== "All Projects" && (
          <div className="space-y-8">
            {/* Category Banner Card */}
            {(() => {
              const currentCat = CATEGORY_SHOWCASE_DATA.find(c => c.name === activeCategory) || {
                name: activeCategory,
                slug: 'custom',
                tagline: 'Specialized Production Cut',
                description: 'Custom video editing and motion graphics.',
                badge: 'SPECIALIZED',
                tools: ['Premiere Pro', 'DaVinci Resolve', 'After Effects'],
                deliverables: ['Master Cut', 'Color Grade', '4K UHD Delivery']
              };
              const catProjects = getCategoryProjects(activeCategory);
              const isDriveSynced = 
                activeCategory === 'Wedding & Event Films' || 
                activeCategory === 'Delivery & Celebration Videos' ||
                activeCategory === 'Commercial & Brand Ads (UGC)' ||
                activeCategory === 'Instagram Reels & Shorts';

              return (
                <div className="space-y-8">
                  {/* Category Hero Glass Banner */}
                  <LiquidGlassCard variant="elevated" className="p-6 sm:p-8 border border-white relative overflow-hidden">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setActiveCategory("All Projects")}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-royalViolet hover:underline cursor-pointer"
                          >
                            <ArrowLeft size={14} />
                            <span>View All Categories</span>
                          </button>
                          <span className="text-obsidian-subtle">•</span>
                          <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-royalViolet/10 text-royalViolet">
                            {currentCat.badge}
                          </span>
                          {isDriveSynced && (
                            <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                              Google Drive Synced
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-2xl liquid-glass flex items-center justify-center shadow-liquid-sm border border-white">
                            {getCategoryIcon(currentCat.name)}
                          </div>
                          <div>
                            <h3 className="text-2xl sm:text-3xl font-black text-obsidian tracking-tight">
                              {currentCat.name}
                            </h3>
                            <p className="text-xs sm:text-sm font-semibold text-royalViolet">
                              {currentCat.tagline}
                            </p>
                          </div>
                        </div>

                        <p className="text-xs sm:text-sm text-obsidian-subtle max-w-2xl leading-relaxed">
                          {currentCat.description}
                        </p>
                      </div>

                      {/* Right side specs */}
                      <div className="flex-shrink-0 w-full md:w-auto p-4 rounded-2xl bg-black/[0.02] border border-black/[0.05] space-y-2">
                        <p className="text-[10px] font-mono font-bold uppercase text-obsidian">
                          Production Deliverables:
                        </p>
                        <div className="space-y-1">
                          {currentCat.deliverables.map(d => (
                            <div key={d} className="flex items-center gap-2 text-xs text-obsidian/80">
                              <CheckCircle2 size={13} className="text-emerald-500" />
                              <span>{d}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </LiquidGlassCard>

                  {/* Projects Grid for this Category */}
                  {catProjects.length > 0 ? (
                    <div className={`grid ${
                      isDriveSynced
                        ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6'
                        : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8'
                    }`}>
                      {catProjects.map((project) => {
                        const isPortrait = project.aspectRatio === '9:16' || project.aspectRatio === '4:5' || (project as any).orientation === 'portrait';

                        return (
                          <div
                            key={project.id}
                            onClick={() => onOpenProject(project)}
                            className={`group cursor-pointer ${isPortrait ? '' : 'sm:col-span-2'}`}
                          >
                            <LiquidGlassCard
                              variant="elevated"
                              hoverEffect
                              className="p-3 sm:p-3.5 border border-white/95 h-full flex flex-col justify-between"
                            >
                              <div className={`relative ${
                                isPortrait ? 'aspect-[9/16] max-h-[380px]' : 'aspect-video'
                              } rounded-2xl overflow-hidden bg-obsidian mb-3 shadow-sm flex items-center justify-center`}>
                                <img
                                  src={project.thumbnail}
                                  alt={project.title}
                                  loading="lazy"
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full liquid-glass-elevated flex items-center justify-center text-obsidian group-hover:scale-115 group-hover:bg-white shadow-liquid-hover transition-all duration-300 border border-white">
                                    <Play className="w-5 h-5 fill-obsidian text-obsidian ml-0.5" />
                                  </div>
                                </div>
                                <div className="absolute top-2.5 left-2.5">
                                  <span className="px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wider uppercase bg-white/90 text-obsidian shadow-sm backdrop-blur-md">
                                    {project.aspectRatio === '4:5' ? '4:5 Reel' : isPortrait ? '9:16 Reel' : project.aspectRatio === '1:1' ? '1:1 Square' : '16:9'}
                                  </span>
                                </div>
                                {project.duration && (
                                  <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md text-[9px] font-mono font-medium bg-black/60 text-white backdrop-blur-md">
                                    {project.duration}
                                  </div>
                                )}
                                <div className="absolute bottom-2 inset-x-2.5 flex items-center justify-between text-white/90 text-[9px] font-mono">
                                  <span>{project.resolution || '4K UHD'}</span>
                                  <span>{project.fps || '60 FPS'}</span>
                                </div>
                              </div>
                              <h4 className="text-sm sm:text-base font-bold text-obsidian group-hover:text-royalViolet transition-colors line-clamp-1">
                                {project.title}
                              </h4>
                              <p className="text-xs text-obsidian-subtle line-clamp-2 mt-1">
                                {project.description}
                              </p>
                            </LiquidGlassCard>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    /* Filtered Category Coming Soon State */
                    <LiquidGlassCard
                      variant="elevated"
                      className="p-8 sm:p-12 border border-white text-center space-y-4 max-w-2xl mx-auto"
                    >
                      <div className="w-16 h-16 rounded-3xl liquid-glass flex items-center justify-center mx-auto text-royalViolet shadow-liquid">
                        {getCategoryIcon(currentCat.name)}
                      </div>
                      <div className="space-y-2">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-royalViolet/10 text-royalViolet border border-royalViolet/20">
                          <Sparkles size={12} />
                          <span>Projects Coming Soon</span>
                        </div>
                        <h4 className="text-2xl font-black text-obsidian tracking-tight">
                          {currentCat.name} Showcase Coming Soon
                        </h4>
                        <p className="text-xs sm:text-sm text-obsidian-subtle leading-relaxed max-w-md mx-auto">
                          Master video cuts for <strong>{currentCat.name}</strong> are currently in post-production. You can upload new video projects directly from the Admin Dashboard, or get in touch for custom bookings.
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
                        <a
                          href="/admin"
                          className="px-6 py-2.5 rounded-full text-xs font-bold bg-obsidian text-white shadow-pill hover:bg-black/85 transition-all flex items-center gap-2"
                        >
                          <Upload size={14} />
                          <span>Upload Video in Admin</span>
                        </a>
                        <a
                          href="#contact"
                          className="px-6 py-2.5 rounded-full text-xs font-bold text-obsidian liquid-glass hover:bg-white transition-all shadow-liquid-sm"
                        >
                          Book {currentCat.name}
                        </a>
                      </div>
                    </LiquidGlassCard>
                  )}
                </div>
              );
            })()}
          </div>
        )}
      </div>
    </section>
  );
};
