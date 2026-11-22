import React from 'react';
import { X, Check, Clock, RotateCcw, ArrowRight, Sparkles } from 'lucide-react';
import { Service, PackageTier } from '../../types';
import { BRAND } from '../../data/portfolioData';
import { LiquidButton } from '../ui/LiquidButton';
import { LiquidBadge } from '../ui/LiquidBadge';

interface PricingModalProps {
  service: Service | null;
  onClose: () => void;
  onSelectPackage: (serviceTitle: string, packageName: string) => void;
}

export const PricingModal: React.FC<PricingModalProps> = ({
  service,
  onClose,
  onSelectPackage
}) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-obsidian/40 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-4xl liquid-glass-elevated rounded-3xl p-6 sm:p-8 shadow-2xl border border-white z-10 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-start justify-between pb-6 border-b border-black/[0.06]">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <LiquidBadge size="xs" variant={service.focus === 'primary' ? 'violet' : 'blue'}>
                {service.badge || 'SERVICES & PACKAGES'}
              </LiquidBadge>
              <span className="text-xs font-semibold text-obsidian-subtle">
                Tailored Deliverables
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-obsidian">
              {service.title} Packages
            </h3>
            <p className="text-sm text-obsidian-subtle mt-1 max-w-xl">
              {service.description}
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full liquid-glass flex items-center justify-center text-obsidian hover:bg-black/5 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Pricing Tiers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
          {service.packages.map((pkg: PackageTier) => (
            <div
              key={pkg.name}
              className={`relative rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 ${
                pkg.recommended
                  ? 'bg-white shadow-liquid-hover border-2 border-royalViolet'
                  : 'bg-white/70 border border-black/[0.06] hover:bg-white shadow-sm'
              }`}
            >
              {pkg.recommended && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-royalViolet text-white shadow-sm flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Most Popular
                  </span>
                </div>
              )}

              <div>
                <h4 className="text-lg font-bold text-obsidian">{pkg.name}</h4>
                <p className="text-xs text-obsidian-subtle min-h-[34px] mt-1">{pkg.tagline}</p>

                {/* Specs Box */}
                <div className="mt-4 p-3 bg-black/[0.02] rounded-xl space-y-2 border border-black/[0.04]">
                  <div className="flex items-center gap-2 text-xs text-obsidian font-medium">
                    <Clock className="w-3.5 h-3.5 text-royalViolet" />
                    <span>Turnaround: <strong className="font-bold">{pkg.turnaround}</strong></span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-obsidian font-medium">
                    <RotateCcw className="w-3.5 h-3.5 text-electricBlue" />
                    <span>Revisions: <strong className="font-bold">{pkg.revisions}</strong></span>
                  </div>
                </div>

                {/* Deliverables List */}
                <div className="mt-5 space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-obsidian">Deliverables:</p>
                  <ul className="space-y-2">
                    {pkg.deliverables.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-obsidian/80">
                        <Check className="w-3.5 h-3.5 text-emerald-600 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-8 pt-4 border-t border-black/[0.04]">
                <LiquidButton
                  variant={pkg.recommended ? 'primary' : 'frosted'}
                  size="sm"
                  className="w-full"
                  onClick={() => {
                    onSelectPackage(service.title, pkg.name);
                    onClose();
                  }}
                  icon={<ArrowRight className="w-3.5 h-3.5" />}
                  iconPosition="right"
                >
                  Book {pkg.name}
                </LiquidButton>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Footer Note */}
        <div className="p-4 rounded-2xl bg-royalViolet/5 border border-royalViolet/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-obsidian">
            <span className="font-bold">Need a bespoke enterprise or custom project package?</span>
            <p className="text-obsidian-subtle">Every video has unique storytelling requirements. Let's discuss your timeline & scope directly.</p>
          </div>
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 text-xs font-bold text-royalViolet hover:underline"
          >
            Direct WhatsApp Inquiry →
          </a>
        </div>
      </div>
    </div>
  );
};
