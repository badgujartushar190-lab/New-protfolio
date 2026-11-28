import React, { useState, useEffect } from 'react';
import { Sparkles, MessageSquare, ArrowUpRight, Film } from 'lucide-react';
import { BRAND } from '../../data/portfolioData';
import { NAV_ITEMS } from '../../data/navigation';
import { LiquidButton } from '../ui/LiquidButton';
import { LiquidBadge } from '../ui/LiquidBadge';

export const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = NAV_ITEMS.map(item => item.href.substring(1));
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (window.location.pathname !== '/') {
      window.location.href = `/${href}`;
      return;
    }
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Desktop Floating Liquid Glass Navigation Capsule */}
      <header className="fixed top-5 inset-x-0 z-50 hidden md:flex justify-center px-4 pointer-events-none">
        <nav 
          className={`pointer-events-auto flex items-center justify-between gap-6 px-4 py-2.5 rounded-full transition-all duration-300 ${
            isScrolled 
              ? 'liquid-glass-elevated shadow-liquid-hover backdrop-blur-28' 
              : 'liquid-glass backdrop-blur-24'
          }`}
          style={{ minWidth: '780px', maxWidth: '980px' }}
        >
          {/* Brand Left Badge */}
          <a 
            href="#home"
            onClick={(e) => scrollToSection(e, '#home')}
            className="flex items-center gap-2.5 pl-2 group select-none cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full bg-obsidian flex items-center justify-center text-white font-extrabold text-sm tracking-wider shadow-sm group-hover:scale-105 transition-transform duration-300">
              T
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-base tracking-tight text-obsidian group-hover:text-royalViolet transition-colors">
                {BRAND.tag}
              </span>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-royalViolet opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-royalViolet"></span>
              </span>
            </div>
          </a>

          {/* Segmented Glass Links */}
          <div className="flex items-center bg-black/[0.03] p-1 rounded-full border border-black/[0.04]">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className={`relative px-4 py-1.5 text-xs font-semibold rounded-full transition-all duration-200 select-none ${
                    isActive 
                      ? 'text-obsidian font-bold shadow-sm bg-white' 
                      : 'text-obsidian/65 hover:text-obsidian hover:bg-white/50'
                  }`}
                >
                  {item.name}
                </a>
              );
            })}
          </div>

          {/* Right Action CTA */}
          <div className="flex items-center gap-2 pr-1">
            <LiquidButton
              size="sm"
              variant="primary"
              onClick={() => {
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              icon={<ArrowUpRight className="w-3.5 h-3.5" />}
              iconPosition="right"
              className="text-xs py-2 px-4 shadow-sm"
            >
              Let's Talk
            </LiquidButton>
          </div>
        </nav>
      </header>

      {/* iOS / Mobile Dynamic Island-Safe Top Frosted Header */}
      <header className="fixed top-0 inset-x-0 z-40 md:hidden liquid-glass border-b border-white/60 pt-safe px-4 pb-2.5 flex items-center justify-between">
        <a 
          href="#home" 
          onClick={(e) => scrollToSection(e, '#home')}
          className="flex items-center gap-2 select-none"
        >
          <div className="w-7 h-7 rounded-full bg-obsidian flex items-center justify-center text-white font-extrabold text-xs shadow-sm">
            T
          </div>
          <span className="font-extrabold text-sm tracking-tight text-obsidian">
            {BRAND.tag}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-royalViolet animate-pulse"></span>
        </a>

        <div className="flex items-center gap-2">
          <LiquidBadge size="xs" variant="violet" className="hidden xs:inline-flex">
            Available for Edits
          </LiquidBadge>
          <a
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-bold bg-obsidian text-white px-3 py-1.5 rounded-full shadow-sm active:scale-95 transition-transform"
          >
            <span>WhatsApp</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
      </header>
    </>
  );
};
