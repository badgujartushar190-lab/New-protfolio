import React, { useState } from 'react';
import { Play, Pause, ArrowRight, Sparkles, Volume2, Maximize2, Sliders, Layers, Film } from 'lucide-react';
import { BRAND, PORTFOLIO_PROJECTS } from '../../data/portfolioData';
import { LiquidButton } from '../ui/LiquidButton';
import { LiquidBadge } from '../ui/LiquidBadge';
import { LiquidGlassCard } from '../ui/LiquidGlassCard';

interface HeroProps {
  onOpenShowreel: () => void;
  onExploreWork: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenShowreel, onExploreWork }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTimecode, setCurrentTimecode] = useState('00:01:24:18');

  // Preview video clip or showreel asset
  const showreelProject = PORTFOLIO_PROJECTS && PORTFOLIO_PROJECTS.length > 0 ? PORTFOLIO_PROJECTS[0] : null;
  const showreelThumbnail = "/hero-showreel.jpg";

  return (
    <section id="home" className="relative pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            
            {/* Top Pro Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full liquid-glass border border-white/90 shadow-liquid-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold tracking-wide text-obsidian">
                Open for Q1/Q2 Creative Bookings
              </span>
              <span className="text-obsidian-subtle">•</span>
              <span className="text-xs font-bold text-royalViolet">
                {BRAND.role}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-extrabold tracking-tight text-obsidian leading-[1.08]">
              Turning Ideas Into <br className="hidden sm:inline" />
              <span className="relative inline-block">
                <span className="relative z-10 bg-gradient-to-r from-obsidian via-royalViolet to-electricBlue bg-clip-text text-transparent">
                  Visual Stories.
                </span>
                <span className="absolute -bottom-1 inset-x-0 h-3 bg-royalViolet/10 -rotate-1 rounded-sm -z-0" />
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg md:text-xl text-obsidian-subtle max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Creative Video Editor specializing in cinematic visuals, motion graphics and professional video experiences.
            </p>

            {/* Dual CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <LiquidButton
                variant="primary"
                size="lg"
                onClick={onExploreWork}
                icon={<ArrowRight className="w-4 h-4" />}
                iconPosition="right"
                className="w-full sm:w-auto shadow-md"
              >
                Explore My Work
              </LiquidButton>

              <LiquidButton
                variant="frosted"
                size="lg"
                onClick={onExploreWork}
                icon={<Film className="w-4 h-4 text-royalViolet" />}
                className="w-full sm:w-auto"
              >
                Browse Portfolio
              </LiquidButton>
            </div>

            {/* Quick Metrics Bar */}
            <div className="pt-8 border-t border-black/[0.06] grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0 text-left">
              <div>
                <p className="text-2xl sm:text-3xl font-black text-obsidian tracking-tight">2+</p>
                <p className="text-xs text-obsidian-subtle font-medium">Years Experience</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-obsidian tracking-tight">70</p>
                <p className="text-xs text-obsidian-subtle font-medium">Projects Completed</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-royalViolet tracking-tight">25+</p>
                <p className="text-xs text-obsidian-subtle font-medium">Happy Clients</p>
              </div>
            </div>
          </div>

          {/* Right Column: Liquid Glass Cinema Showreel Player Frame with NLE Accents */}
          <div className="lg:col-span-6 relative">
            
            {/* Ambient Glow behind player */}
            <div className="absolute -inset-4 bg-gradient-to-r from-royalViolet/20 to-electricBlue/20 rounded-[40px] blur-2xl opacity-70 -z-10" />

            {/* Main Cinema Player Card */}
            <LiquidGlassCard variant="elevated" className="p-3 sm:p-4 shadow-liquid-lg border border-white">
              
              {/* Top Cinema Player Bar */}
              <div className="flex items-center justify-between pb-3 px-1 border-b border-black/[0.05] mb-3">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-400/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-amber-400/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-400/80 inline-block" />
                  </div>
                  <span className="text-xs font-mono font-semibold text-obsidian-muted pl-2">
                    SEQUENCE: SHOWREEL_MASTER_2026.prproj
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="hidden sm:inline-flex px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-black/[0.05] text-obsidian">
                    {currentTimecode}
                  </span>
                  <LiquidBadge size="xs" variant="violet">
                    4K 60FPS
                  </LiquidBadge>
                </div>
              </div>

              {/* Video Screen Container (Static Showcase Image - No Video Playback) */}
              <div 
                className="relative aspect-video rounded-2xl overflow-hidden bg-obsidian select-none group shadow-inner"
              >
                {/* Background Showcase Image (Laptop Suite Photo) */}
                <img 
                  src={showreelThumbnail} 
                  alt="TUSHA.FX — 2026 Editorial Reel"
                  className="w-full h-full object-cover object-[center_38%] group-hover:scale-102 transition-transform duration-700"
                />

                {/* Subtle Ambient Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/20 to-black/30 pointer-events-none" />

                {/* Badges Overlay - Top Left */}
                <div className="absolute top-3 left-3 flex items-center gap-2 pointer-events-none z-10">
                  <span className="px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-bold tracking-wider uppercase bg-black/75 text-white backdrop-blur-md border border-white/20 shadow-sm">
                    CINEMA SHOWREEL
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-mono font-bold bg-royalViolet text-white backdrop-blur-md shadow-sm">
                    01:24
                  </span>
                </div>

                {/* Centered Cinema Play Button (Visual Match to Reference Mockup) */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/95 text-obsidian shadow-2xl flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                    <Play className="w-6 h-6 sm:w-7 sm:h-7 text-obsidian fill-current translate-x-0.5" />
                  </div>
                </div>

                {/* Bottom Left Title & Click to Play Badge */}
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between pointer-events-none z-10">
                  <div>
                    <p className="text-white text-sm sm:text-base font-extrabold tracking-wide drop-shadow-md">
                      TUSHA.FX — 2026 Editorial Reel
                    </p>
                    <p className="text-white/80 text-xs drop-shadow font-medium">
                      Commercials • Cinematic Reels • Motion Graphics
                    </p>
                  </div>
                  <div className="hidden xs:inline-flex items-center px-3 py-1 rounded-md bg-black/70 backdrop-blur-md text-white/90 text-[11px] font-bold border border-white/20 shadow">
                    Click to Play
                  </div>
                </div>
              </div>

              {/* Multi-Track NLE Timeline Visual Accents (Premiere / DaVinci Style) */}
              <div className="mt-3 pt-3 border-t border-black/[0.05] bg-black/[0.02] rounded-xl p-2.5 space-y-1.5">
                <div className="flex items-center justify-between text-[10px] font-mono text-obsidian-subtle mb-1">
                  <span className="flex items-center gap-1.5 font-bold text-obsidian">
                    <Sliders className="w-3 h-3 text-royalViolet" />
                    TIMELINE MONITOR
                  </span>
                  <span className="text-royalViolet font-bold">23.976 fps • Rec.709</span>
                </div>

                {/* Track V2: Motion & Titles */}
                <div className="flex items-center gap-2">
                  <span className="w-6 text-[9px] font-mono font-bold text-obsidian/60">V2</span>
                  <div className="relative flex-1 h-3.5 bg-white rounded-md border border-black/[0.06] overflow-hidden flex items-center">
                    <div className="w-1/4 h-full bg-royalViolet/20 border-r border-royalViolet/40" />
                    <div className="w-1/3 h-full bg-electricBlue/20 border-r border-electricBlue/40 ml-2" />
                    <div className="w-1/5 h-full bg-royalViolet/25 border-r border-royalViolet/40 ml-4" />
                    {/* Simulated moving playhead */}
                    <div className="absolute left-[38%] inset-y-0 w-0.5 bg-red-500 shadow-sm" />
                  </div>
                </div>

                {/* Track V1: Primary Cut */}
                <div className="flex items-center gap-2">
                  <span className="w-6 text-[9px] font-mono font-bold text-obsidian/60">V1</span>
                  <div className="relative flex-1 h-4 bg-white rounded-md border border-black/[0.06] overflow-hidden flex items-center">
                    <div className="w-[18%] h-full bg-emerald-500/15 border-r border-emerald-500/30 text-[8px] font-mono flex items-center px-1 text-emerald-800">Clip_01</div>
                    <div className="w-[22%] h-full bg-blue-500/15 border-r border-blue-500/30 text-[8px] font-mono flex items-center px-1 text-blue-800">Clip_02</div>
                    <div className="w-[30%] h-full bg-purple-500/15 border-r border-purple-500/30 text-[8px] font-mono flex items-center px-1 text-purple-800">Clip_03_Grade</div>
                    <div className="w-[30%] h-full bg-amber-500/15 text-[8px] font-mono flex items-center px-1 text-amber-800">Clip_04_Outro</div>
                    {/* Playhead marker */}
                    <div className="absolute left-[38%] inset-y-0 w-0.5 bg-red-500" />
                  </div>
                </div>

                {/* Track A1: Audio Stems & SFX */}
                <div className="flex items-center gap-2">
                  <span className="w-6 text-[9px] font-mono font-bold text-obsidian/60">A1</span>
                  <div className="relative flex-1 h-3.5 bg-white rounded-md border border-black/[0.06] overflow-hidden flex items-center px-1">
                    {/* Waveform representation */}
                    <div className="flex items-center gap-0.5 w-full h-full opacity-60">
                      {[40, 70, 30, 90, 60, 20, 85, 95, 45, 60, 80, 100, 75, 40, 85, 90, 60, 35, 80, 60, 40, 70, 95, 80, 50, 30, 60].map((h, i) => (
                        <span 
                          key={i} 
                          className="w-1 bg-royalViolet/70 rounded-full" 
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                    {/* Playhead marker */}
                    <div className="absolute left-[38%] inset-y-0 w-0.5 bg-red-500" />
                  </div>
                </div>
              </div>

              {/* Glass Production Badges Footer */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-black/[0.04]">
                <div className="flex flex-wrap items-center gap-1.5">
                  <LiquidBadge size="xs" variant="frosted">Premiere Pro</LiquidBadge>
                  <LiquidBadge size="xs" variant="frosted">After Effects</LiquidBadge>
                  <LiquidBadge size="xs" variant="frosted">DaVinci Resolve</LiquidBadge>
                </div>
                <span className="text-[11px] font-mono text-obsidian-subtle font-medium">
                  Lossless 4K ProRes 422 HQ
                </span>
              </div>
            </LiquidGlassCard>

            {/* Floating Specular Mini Glass Card: Viral Retention */}
            <div className="absolute -bottom-6 -left-6 hidden sm:block">
              <LiquidGlassCard variant="elevated" className="p-3 shadow-xl border border-white">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-royalViolet/10 flex items-center justify-center text-royalViolet font-bold">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-black text-obsidian">High-Retention Cuts</p>
                    <p className="text-[10px] text-obsidian-subtle">Engineered for 70%+ Watch Time</p>
                  </div>
                </div>
              </LiquidGlassCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
