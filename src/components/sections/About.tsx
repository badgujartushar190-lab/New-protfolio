import React from 'react';
import { motion } from 'framer-motion';
import { Film, Award, Users, Video, Sparkles, Check, ArrowUpRight, MessageSquare, Download } from 'lucide-react';
import { BRAND, SOFTWARE_STACK } from '../../data/portfolioData';
import { LiquidGlassCard } from '../ui/LiquidGlassCard';
import { LiquidBadge } from '../ui/LiquidBadge';
import { LiquidButton } from '../ui/LiquidButton';

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-20 md:py-28 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2">
            <LiquidBadge variant="violet" size="sm">
              THE CREATOR BEHIND TUSHA.FX
            </LiquidBadge>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-obsidian tracking-tight">
            Obsessed with Pacing, <br />
            <span className="bg-gradient-to-r from-royalViolet to-electricBlue bg-clip-text text-transparent">
              Precision & Cinematic Color
            </span>
          </h2>

          <p className="text-base sm:text-lg text-obsidian-subtle leading-relaxed">
            Over 2 years sculpting visual stories, transforming raw camera footage into high-yield commercials, viral short-form retention reels, and emotional heirloom films.
          </p>
        </div>

        {/* Bio & Profile Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Left Column: Tushar's Real Photo with Liquid Glass Framing */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer specular glow */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-royalViolet/25 to-electricBlue/25 rounded-[36px] blur-2xl opacity-70 -z-10" />

              {/* Liquid glass frame */}
              <LiquidGlassCard variant="elevated" className="p-3 sm:p-4 border border-white">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-obsidian shadow-inner">
                  <img
                    src="/profile.jpg"
                    alt="Tushar Badgujar (TUSHA.FX) - Creative Video Editor & Motion Designer"
                    className="w-full h-full object-cover object-top hover:scale-102 transition-transform duration-500"
                    onError={(e) => {
                      // Fallback if local image takes a moment
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80";
                    }}
                  />

                  {/* Gradient bottom shadow */}
                  <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-obsidian/90 via-obsidian/40 to-transparent" />

                  {/* Identification badge over photo */}
                  <div className="absolute bottom-4 inset-x-4 flex items-end justify-between">
                    <div>
                      <p className="text-white text-base font-extrabold tracking-wide drop-shadow">
                        {BRAND.fullName}
                      </p>
                      <p className="text-white/80 text-xs font-mono drop-shadow">
                        {BRAND.tag} • Senior Post-Production
                      </p>
                    </div>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34D399]" />
                  </div>
                </div>
              </LiquidGlassCard>

              {/* Floating Stat Badge */}
              <div className="absolute -bottom-5 -right-5 hidden sm:block">
                <LiquidGlassCard variant="elevated" className="p-4 shadow-xl border border-white">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-royalViolet/10 flex items-center justify-center text-royalViolet font-black text-lg">
                      2+
                    </div>
                    <div>
                      <p className="text-xs font-black text-obsidian">Years Experience</p>
                      <p className="text-[10px] text-obsidian-subtle">High-End Post-Production</p>
                    </div>
                  </div>
                </LiquidGlassCard>
              </div>
            </div>
          </div>

          {/* Right Column: Bio Details, Narrative & Experience Counters */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-royalViolet block">
                The Creative Journey
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-obsidian tracking-tight">
                "Every frame must serve the emotion of the story."
              </h3>
              <p className="text-sm sm:text-base text-obsidian-subtle leading-relaxed">
                I am <strong className="text-obsidian font-bold">Tushar Badgujar</strong> (known as <strong className="text-obsidian font-bold">{BRAND.tag}</strong>), a creative video editor, motion graphics artist, and colorist dedicated to crafting visual masterpieces.
              </p>
              <p className="text-sm sm:text-base text-obsidian-subtle leading-relaxed">
                With over two years operating at the intersection of cinematic storytelling and viral viewer retention, I help creators scale their audiences and brands tell unforgettable stories. Whether synchronizing fast-paced automotive sequences, grading emotional wedding vows, or animating 3D motion graphics, my workflow is built on surgical precision, clean sound design, and speed.
              </p>
            </div>

            {/* Creative Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              {BRAND.stats.map((stat) => (
                <LiquidGlassCard key={stat.label} variant="subtle" className="p-4 text-center border border-white">
                  <p className="text-2xl sm:text-3xl font-black text-obsidian tracking-tight">
                    {stat.value}
                  </p>
                  <p className="text-xs font-bold text-obsidian mt-1">
                    {stat.label}
                  </p>
                  <p className="text-[10px] text-obsidian-subtle mt-0.5">
                    {stat.description}
                  </p>
                </LiquidGlassCard>
              ))}
            </div>

            {/* Action CTAs */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <LiquidButton
                variant="primary"
                size="md"
                onClick={() => {
                  const el = document.getElementById('contact');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                icon={<MessageSquare className="w-4 h-4" />}
              >
                Inquire For Your Project
              </LiquidButton>

              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold tracking-wide text-obsidian liquid-glass hover:bg-white active:scale-95 transition-all shadow-sm border border-white/90 min-h-[44px]"
              >
                <span>Direct WhatsApp (+91 7984909192)</span>
                <ArrowUpRight className="w-4 h-4 text-royalViolet" />
              </a>
            </div>
          </div>
        </div>

        {/* Software Stack & Proficiency Meters */}
        <div className="mt-16 pt-12 border-t border-black/[0.06]">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-xl sm:text-2xl font-extrabold text-obsidian">
              Production Software & Technical Stack
            </h3>
            <p className="text-xs sm:text-sm text-obsidian-subtle mt-1">
              Top-tier industry post-production tools utilized for lossless 4K mastering and visual effects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SOFTWARE_STACK.map((skill, idx) => (
              <LiquidGlassCard
                key={skill.name}
                variant="standard"
                hoverEffect={true}
                className="p-5 border border-white/90 flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1 hover:shadow-liquid-hover"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-bold text-obsidian">{skill.name}</h4>
                    <span className="text-xs font-mono font-bold text-royalViolet">
                      {skill.level}%
                    </span>
                  </div>
                  
                  <p className="text-xs text-obsidian-subtle leading-relaxed mb-4">
                    {skill.description}
                  </p>
                </div>

                {/* Horizontal Progress Meter Bar Track */}
                <div className="w-full h-2 bg-black/[0.04] rounded-full overflow-hidden p-0.5 border border-black/[0.03] relative">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true, margin: '-20px' }}
                    transition={{
                      duration: 1.3,
                      delay: idx * 0.1,
                      ease: [0.22, 1, 0.36, 1]
                    }}
                    className="h-full rounded-full relative overflow-hidden"
                    style={{
                      background: 'linear-gradient(90deg, #6d28d9 0%, #8b5cf6 50%, #a855f7 100%)',
                      boxShadow: '0 0 10px rgba(139, 92, 246, 0.45)'
                    }}
                  >
                    {/* Continuous light shimmer sweep gliding across the filled bar */}
                    <span
                      className="absolute inset-0 w-full h-full animate-line-shimmer pointer-events-none"
                      style={{
                        background: 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.65) 50%, transparent 100%)'
                      }}
                    />
                  </motion.div>
                </div>
              </LiquidGlassCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
