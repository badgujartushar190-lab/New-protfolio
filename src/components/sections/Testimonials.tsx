import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../../data/portfolioData';
import { LiquidGlassCard } from '../ui/LiquidGlassCard';
import { LiquidBadge } from '../ui/LiquidBadge';

export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" className="relative py-20 md:py-28 z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2">
            <LiquidBadge variant="violet" size="sm">
              CLIENT TESTIMONIALS & REPUTATION
            </LiquidBadge>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-obsidian tracking-tight">
            Trusted by Creators, <br />
            <span className="bg-gradient-to-r from-royalViolet to-electricBlue bg-clip-text text-transparent">
              Producers & Brands
            </span>
          </h2>

          <p className="text-base sm:text-lg text-obsidian-subtle leading-relaxed">
            Real feedback from YouTube creators, marketing directors, music producers, and couples who trusted TUSHA.FX with their visual stories.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((item, index) => (
            <LiquidGlassCard
              key={item.id}
              variant="elevated"
              className="p-6 flex flex-col justify-between border border-white hover:-translate-y-1 transition-transform duration-300"
            >
              <div>
                {/* 5-Star Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={15}
                      className="fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>

                {/* Quote Icon */}
                <Quote className="w-6 h-6 text-royalViolet/30 mb-2 rotate-180" />

                {/* Text */}
                <p className="text-xs sm:text-sm text-obsidian/85 leading-relaxed italic mb-6">
                  "{item.text}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-4 border-t border-black/[0.05] flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-royalViolet to-electricBlue flex items-center justify-center text-white font-bold text-xs shadow-sm flex-shrink-0">
                  {item.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-obsidian">
                    {item.name}
                  </h4>
                  <p className="text-[10px] text-obsidian-subtle font-medium">
                    {item.role} {item.company && `• ${item.company}`}
                  </p>
                </div>
              </div>
            </LiquidGlassCard>
          ))}
        </div>

        {/* Verified Satisfaction Guarantee Bar */}
        <div className="mt-12 p-4 rounded-2xl liquid-glass max-w-2xl mx-auto flex items-center justify-center gap-3 text-center text-xs text-obsidian font-semibold border border-white">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>100% Satisfaction Rate with guaranteed revision rounds on every project.</span>
        </div>
      </div>
    </section>
  );
};
