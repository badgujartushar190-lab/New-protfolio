import React, { useState } from 'react';
import { Film, Smartphone, Sparkles, Camera, Code2, ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { SERVICES, BRAND } from '../../data/portfolioData';
import { Service } from '../../types';
import { LiquidGlassCard } from '../ui/LiquidGlassCard';
import { LiquidBadge } from '../ui/LiquidBadge';
import { LiquidButton } from '../ui/LiquidButton';
import { PricingModal } from '../modals/PricingModal';

interface ServicesProps {
  onSelectServiceForEnquiry: (serviceName: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectServiceForEnquiry }) => {
  const [selectedServiceForPricing, setSelectedServiceForPricing] = useState<Service | null>(null);

  // Separate 90% Primary Video/Motion and 10% Secondary Web Dev
  const primaryServices = SERVICES.filter(s => s.focus === 'primary');
  const webDevService = SERVICES.find(s => s.focus === 'secondary');

  const getServiceIcon = (iconName: string) => {
    const className = "w-6 h-6 text-royalViolet";
    switch (iconName) {
      case 'Film': return <Film className={className} />;
      case 'Smartphone': return <Smartphone className={className} />;
      case 'Sparkles': return <Sparkles className={className} />;
      case 'Camera': return <Camera className={className} />;
      case 'Code2': return <Code2 className="w-6 h-6 text-electricBlue" />;
      default: return <Film className={className} />;
    }
  };

  return (
    <section id="services" className="relative py-20 md:py-28 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2">
            <LiquidBadge variant="violet" size="sm">
              90% VIDEO & MOTION • 10% WEB
            </LiquidBadge>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-obsidian tracking-tight">
            Comprehensive Post-Production <br />
            <span className="bg-gradient-to-r from-royalViolet to-electricBlue bg-clip-text text-transparent">
              & Motion Solutions
            </span>
          </h2>

          <p className="text-base sm:text-lg text-obsidian-subtle leading-relaxed">
            High-craft visual editing, viral short-form retention pacing, cinematic wedding color science, and dynamic motion graphics tailored for maximum engagement.
          </p>
        </div>

        {/* 4 Primary Liquid Glass Cards (Video & Motion - 90%) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {primaryServices.map((service) => (
            <LiquidGlassCard
              key={service.id}
              variant="elevated"
              className="p-8 flex flex-col justify-between border border-white hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                {/* Card Top: Icon & Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-13 h-13 p-3.5 rounded-2xl liquid-glass flex items-center justify-center shadow-sm">
                    {getServiceIcon(service.iconName)}
                  </div>
                  {service.badge && (
                    <LiquidBadge size="xs" variant="violet">
                      {service.badge}
                    </LiquidBadge>
                  )}
                </div>

                {/* Title & Description */}
                <h3 className="text-2xl font-extrabold text-obsidian tracking-tight mb-2">
                  {service.title}
                </h3>
                <p className="text-xs font-bold uppercase tracking-wider text-royalViolet mb-4">
                  {service.subtitle}
                </p>
                <p className="text-sm text-obsidian-subtle leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Deliverables Checklist */}
                <div className="space-y-2.5 pt-4 border-t border-black/[0.05]">
                  <p className="text-xs font-bold uppercase tracking-wider text-obsidian">
                    Key Deliverables:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {service.deliverablesSummary.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-obsidian/80">
                        <CheckCircle2 className="w-3.5 h-3.5 text-royalViolet flex-shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="mt-8 pt-6 border-t border-black/[0.05] flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedServiceForPricing(service)}
                  className="text-xs font-bold text-obsidian hover:text-royalViolet transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>View Packages & Turnaround</span>
                  <ChevronRight className="w-3.5 h-3.5 text-royalViolet" />
                </button>

                <LiquidButton
                  size="sm"
                  variant="primary"
                  onClick={() => onSelectServiceForEnquiry(service.title)}
                  icon={<ArrowRight className="w-3.5 h-3.5" />}
                  iconPosition="right"
                >
                  Book Service
                </LiquidButton>
              </div>
            </LiquidGlassCard>
          ))}
        </div>

        {/* 1 Compact Secondary Glass Bar for Web Development (10% Focus) */}
        {webDevService && (
          <div className="relative">
            <LiquidGlassCard variant="standard" className="p-6 sm:p-8 border border-white/90">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                
                {/* Left info */}
                <div className="flex items-start sm:items-center gap-4">
                  <div className="w-12 h-12 p-3 rounded-2xl bg-electricBlue/10 flex items-center justify-center flex-shrink-0">
                    <Code2 className="w-6 h-6 text-electricBlue" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-lg sm:text-xl font-extrabold text-obsidian">
                        {webDevService.title}
                      </h4>
                      <LiquidBadge size="xs" variant="blue">
                        10% SECONDARY SPECIALTY
                      </LiquidBadge>
                    </div>
                    <p className="text-xs sm:text-sm text-obsidian-subtle mt-1 max-w-2xl">
                      {webDevService.description}
                    </p>
                  </div>
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                  <button
                    type="button"
                    onClick={() => setSelectedServiceForPricing(webDevService)}
                    className="text-xs font-bold text-obsidian hover:text-electricBlue px-4 py-2 rounded-full border border-black/10 liquid-glass hover:bg-white transition-all cursor-pointer whitespace-nowrap"
                  >
                    View Web Tiers
                  </button>

                  <LiquidButton
                    size="sm"
                    variant="primary"
                    onClick={() => onSelectServiceForEnquiry('Web Development')}
                    icon={<ArrowRight className="w-3.5 h-3.5" />}
                    iconPosition="right"
                    className="whitespace-nowrap"
                  >
                    Inquire Web App
                  </LiquidButton>
                </div>
              </div>
            </LiquidGlassCard>
          </div>
        )}
      </div>

      {/* Pricing Modal */}
      <PricingModal
        service={selectedServiceForPricing}
        onClose={() => setSelectedServiceForPricing(null)}
        onSelectPackage={(serviceTitle, packageName) => {
          onSelectServiceForEnquiry(`${serviceTitle} - ${packageName}`);
        }}
      />
    </section>
  );
};
