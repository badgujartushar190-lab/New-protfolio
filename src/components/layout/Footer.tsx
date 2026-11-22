import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Mail, Phone, Instagram, Linkedin, Github, Heart, Shield } from 'lucide-react';
import { BRAND } from '../../data/portfolioData';
import { NAV_ITEMS } from '../../data/navigation';
import { LiquidBadge } from '../ui/LiquidBadge';

interface FooterProps {
  onOpenAdmin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-black/[0.06] bg-white/70 backdrop-blur-20 pb-28 md:pb-12 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-obsidian flex items-center justify-center text-white font-black text-base shadow-sm">
                T
              </div>
              <span className="font-extrabold text-xl tracking-tight text-obsidian">
                {BRAND.tag}
              </span>
              <LiquidBadge size="xs" variant="violet">
                Video Editor & Motion Designer
              </LiquidBadge>
            </div>
            
            <p className="text-obsidian-subtle text-sm max-w-md leading-relaxed">
              Crafting high-impact video stories, viral retention edits, dynamic motion graphics, and high-performance digital experiences for creators, production houses, and brands worldwide.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full liquid-glass flex items-center justify-center text-obsidian hover:text-royalViolet hover:scale-105 transition-all shadow-sm"
                aria-label="Instagram"
              >
                <Instagram size={17} />
              </a>
              <a
                href={BRAND.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full liquid-glass flex items-center justify-center text-obsidian hover:text-electricBlue hover:scale-105 transition-all shadow-sm"
                aria-label="LinkedIn"
              >
                <Linkedin size={17} />
              </a>
              <a
                href={BRAND.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full liquid-glass flex items-center justify-center text-obsidian hover:text-obsidian hover:scale-105 transition-all shadow-sm"
                aria-label="GitHub"
              >
                <Github size={17} />
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                className="w-9 h-9 rounded-full liquid-glass flex items-center justify-center text-obsidian hover:text-royalViolet hover:scale-105 transition-all shadow-sm"
                aria-label="Email"
              >
                <Mail size={17} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-obsidian mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-obsidian-subtle hover:text-obsidian transition-colors font-medium"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Direct */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-obsidian mb-4">
              Get in Touch
            </h4>
            <div className="space-y-2.5 text-sm text-obsidian-subtle">
              <p className="font-medium text-obsidian">{BRAND.email}</p>
              <p>{BRAND.phoneDisplay}</p>
              <p>{BRAND.location}</p>
              <div className="pt-2">
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-royalViolet hover:underline"
                >
                  <span>Chat on WhatsApp</span>
                  <span>→</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-black/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-obsidian-subtle">
          <p>© {new Date().getFullYear()} {BRAND.fullName} ({BRAND.tag}). All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link
              to="/admin"
              className="flex items-center gap-1.5 text-xs text-obsidian-subtle hover:text-royalViolet transition-colors cursor-pointer"
              title="Admin Control Center"
            >
              <Shield size={13} />
              <span>Admin Portal</span>
            </Link>
            <span className="flex items-center gap-1">
              Engineered with Spatial Liquid Glass UI
            </span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-obsidian font-bold hover:text-royalViolet transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
