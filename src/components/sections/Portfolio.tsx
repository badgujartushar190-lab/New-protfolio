import React, { useState, useEffect } from 'react';
import { Play, Sparkles, Filter, Clock, Eye, Layers, RefreshCw, Film, ArrowRight } from 'lucide-react';
import { PORTFOLIO_PROJECTS, PORTFOLIO_CATEGORIES } from '../../data/portfolioData';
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
          setCategories(['All Projects']);
        }
      } catch (err) {
        setCategories(['All Projects']);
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
          // If categories weren't fetched or empty, dynamically derive from projects
          if (data.projects.length > 0) {
            const projectCats = data.projects.map(p => p.category).filter(Boolean);
            if (projectCats.length > 0) {
              setCategories(prev => [...new Set(['All Projects', ...prev.filter(c => c !== 'All Projects'), ...projectCats])]);
            }
          }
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
            Connected to TUSHA.FX production REST API & Google Drive master playback. Click any project to launch the Cinema player, stream master cuts, or inspect project timeline specs.
          </p>
        </div>

        {/* Interactive Frosted Glass Category Filter Pills (Shown when categories exist) */}
        {categories.length > 1 && (
          <div className="relative mb-12">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-2 px-1 -mx-2 sm:mx-0 sm:justify-center">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap transition-all duration-200 cursor-pointer select-none min-h-[44px] flex items-center justify-center ${
                      isActive
                        ? 'bg-obsidian text-white shadow-pill scale-[1.02] border border-white/20'
                        : 'liquid-glass text-obsidian/75 hover:text-obsidian hover:bg-white shadow-liquid-sm'
                    }`}
                  >
                    {cat}
                    {cat === "All Projects" && (
                      <span className={`ml-2 text-[10px] px-2 py-0.5 rounded-full ${isActive ? 'bg-white/20 text-white' : 'bg-black/5 text-obsidian'}`}>
                        {projects.length}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Loading Skeletons */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 animate-pulse">
            {[1, 2, 3].map((n) => (
              <div key={n} className="rounded-3xl liquid-glass p-4 border border-white/80 space-y-4">
                <div className="aspect-video bg-black/10 rounded-2xl flex items-center justify-center">
                  <RefreshCw className="w-6 h-6 text-royalViolet/40 animate-spin" />
                </div>
                <div className="h-4 bg-black/10 rounded w-3/4" />
                <div className="h-3 bg-black/5 rounded w-1/2" />
              </div>
            ))}
          </div>
        )}

        {/* Empty State when no projects added yet */}
        {!isLoading && projects.length === 0 && (
          <div className="max-w-2xl mx-auto my-8">
            <LiquidGlassCard variant="elevated" className="p-8 sm:p-12 text-center border border-white space-y-6">
              <div className="w-16 h-16 rounded-3xl liquid-glass flex items-center justify-center mx-auto text-royalViolet shadow-liquid">
                <Film className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-royalViolet/10 text-royalViolet border border-royalViolet/20">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Curating Showcase</span>
                </div>
                <h3 className="text-2xl font-black text-obsidian tracking-tight">
                  Portfolio Under Dynamic Curation
                </h3>
                <p className="text-sm text-obsidian-subtle leading-relaxed max-w-lg mx-auto">
                  I am currently updating this showcase with real Google Drive master edits. You can add new projects directly via the Admin Dashboard, or contact me to review private reels.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href="/admin"
                  className="px-6 py-2.5 rounded-full text-xs font-bold bg-obsidian text-white shadow-pill hover:bg-black/85 transition-all flex items-center gap-2"
                >
                  <span>Open Admin Dashboard</span>
                  <ArrowRight size={14} />
                </a>
                <a
                  href="#contact"
                  className="px-6 py-2.5 rounded-full text-xs font-bold text-obsidian liquid-glass hover:bg-white transition-all shadow-liquid-sm"
                >
                  Get in Touch
                </a>
              </div>
            </LiquidGlassCard>
          </div>
        )}

        {/* Projects Grid */}
        {!isLoading && projects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                onClick={() => onOpenProject(project)}
                className="group cursor-pointer"
              >
                <LiquidGlassCard
                  variant="elevated"
                  hoverEffect
                  className="p-3.5 sm:p-4 border border-white/95 h-full flex flex-col justify-between"
                >
                  {/* Image Container with Center Liquid Play Button */}
                  <div className="relative aspect-video rounded-2xl overflow-hidden bg-obsidian mb-4 shadow-sm">
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />

                    {/* Dark gradient vignette */}
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                    {/* Centered Liquid Glass Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-13 h-13 rounded-full liquid-glass-elevated flex items-center justify-center text-obsidian group-hover:scale-115 group-hover:bg-white shadow-liquid-hover transition-all duration-300 border border-white">
                        <Play className="w-5 h-5 fill-obsidian text-obsidian ml-0.5" />
                      </div>
                    </div>

                    {/* Top Category Badge */}
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-white/85 text-obsidian shadow-sm backdrop-blur-md border border-white/90">
                        {project.category}
                      </span>
                    </div>

                    {/* Top Right Duration / Cuts badge */}
                    <div className="absolute top-3 right-3 flex items-center gap-1">
                      {project.fileIds && project.fileIds.length > 1 && (
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-royalViolet text-white backdrop-blur-md">
                          {project.fileIds.length} CUTS
                        </span>
                      )}
                      {project.duration && (
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-medium bg-black/60 text-white backdrop-blur-md">
                          {project.duration}
                        </span>
                      )}
                    </div>

                    {/* Bottom Stats & FPS */}
                    <div className="absolute bottom-2.5 inset-x-3 flex items-center justify-between text-white/90 text-[10px] font-mono">
                      <span>{project.resolution || '4K UHD'}</span>
                      <span>{project.fps || '60 FPS'}</span>
                    </div>
                  </div>

                  {/* Project Info */}
                  <div className="space-y-2 flex-grow">
                    <h3 className="text-lg font-bold text-obsidian group-hover:text-royalViolet transition-colors line-clamp-1">
                      {project.title}
                    </h3>
                    <p className="text-xs text-obsidian-subtle leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  {/* Footer Tools Pills */}
                  <div className="mt-4 pt-3 border-t border-black/[0.05] flex items-center justify-between">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {project.tools && project.tools.slice(0, 2).map((tool) => (
                        <span
                          key={tool}
                          className="text-[10px] font-semibold text-obsidian-muted px-2 py-0.5 rounded-full bg-black/[0.04]"
                        >
                          {tool}
                        </span>
                      ))}
                      {project.tools && project.tools.length > 2 && (
                        <span className="text-[10px] font-semibold text-obsidian-subtle">
                          +{project.tools.length - 2}
                        </span>
                      )}
                    </div>

                    <span className="text-xs font-bold text-royalViolet flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      <span>Watch</span>
                      <span>→</span>
                    </span>
                  </div>
                </LiquidGlassCard>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
