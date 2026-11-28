import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight, Heart, PartyPopper, Smartphone, Target,
  Mic, Bot, Film, CheckCircle2
} from 'lucide-react';
import { CATEGORY_SHOWCASE_DATA } from '../../data/portfolioData';
import { Project } from '../../types';
import { LiquidGlassCard } from '../ui/LiquidGlassCard';
import { LiquidBadge } from '../ui/LiquidBadge';
import { fetchCategories } from '../../services/api';

interface PortfolioProps {
  onOpenProject?: (project: Project) => void;
}

export const Portfolio: React.FC<PortfolioProps> = () => {
  const navigate = useNavigate();
  const [categoryCounts, setCategoryCounts] = useState<Record<string, number>>({
    'Wedding & Event Films': 10,
    'Delivery & Celebration Videos': 7,
    'Instagram Reels & Shorts': 5,
    'Commercial & Brand Ads (UGC)': 6,
    'Producast Video Editing': 0,
    'AI Video Production': 2,
  });

  // Fetch live category counts from API
  useEffect(() => {
    async function loadCategoryCounts() {
      try {
        const catData = await fetchCategories(true);
        if (catData && catData.length > 0) {
          const counts: Record<string, number> = {};
          catData.forEach((c: any) => {
            if (c.name && c.projectCount !== undefined) {
              // Only overwrite cached counts if valid count exists or if explicit
              if (c.projectCount > 0 || counts[c.name] === undefined) {
                counts[c.name] = c.projectCount;
              }
            }
          });
          setCategoryCounts(prev => ({ ...prev, ...counts }));
        }
      } catch (err) {
        console.warn('Could not load dynamic category counts, using cached values:', err);
      }
    }
    loadCategoryCounts();
  }, []);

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

  const handleExploreCategory = (slug: string) => {
    navigate(`/portfolio/${slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="portfolio" className="relative py-20 md:py-28 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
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
            Explore 6 specialized editing categories. Click <strong>Explore</strong> on any category to view its complete high-resolution video gallery, technical specifications, and master cuts.
          </p>
        </div>

        {/* 6 Premium Category Overview Cards (Main Portfolio Page - No Videos Directly Below) */}
        <div className="space-y-6">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-obsidian tracking-tight">
                Portfolio Categories
              </h3>
              <p className="text-xs sm:text-sm text-obsidian-subtle">
                Select a category below to explore its dedicated video gallery.
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-royalViolet px-3 py-1 rounded-full liquid-glass border border-white/80">
              6 SPECIALIZED DISCIPLINES
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {CATEGORY_SHOWCASE_DATA.map((cat) => {
              const liveCount = categoryCounts[cat.name] ?? 0;

              return (
                <div
                  key={cat.slug}
                  onClick={() => handleExploreCategory(cat.slug)}
                  className="group cursor-pointer select-none pointer-events-auto"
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

                    {/* Card Footer: Project Status & Explore CTA */}
                    <div className="mt-6 pt-4 border-t border-black/[0.05] flex items-center justify-between">
                      {liveCount > 0 ? (
                        <span className="text-xs font-mono font-bold text-emerald-600 flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          {liveCount} {liveCount === 1 ? 'Project Live' : 'Projects Live'}
                        </span>
                      ) : (
                        <span className="text-xs font-mono font-semibold text-obsidian-muted flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-royalViolet/50" />
                          Projects Coming Soon
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleExploreCategory(cat.slug);
                        }}
                        className="text-xs font-bold text-royalViolet flex items-center gap-1 group-hover:translate-x-1.5 transition-transform cursor-pointer relative z-20 pointer-events-auto active:scale-95"
                      >
                        <span>Explore</span>
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  </LiquidGlassCard>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
