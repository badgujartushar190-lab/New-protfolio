import React, { useState, useEffect } from 'react';
import { Home, Layers, PlaySquare, User, Send } from 'lucide-react';
import { NAV_ITEMS } from '../../data/navigation';

export const MobileTabBar: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = NAV_ITEMS.map(item => item.href.substring(1));
      const scrollPos = window.scrollY + 250;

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

  const getIcon = (iconName: string, active: boolean) => {
    const size = 20;
    const strokeWidth = active ? 2.4 : 1.8;
    switch (iconName) {
      case 'Home': return <Home size={size} strokeWidth={strokeWidth} />;
      case 'Layers': return <Layers size={size} strokeWidth={strokeWidth} />;
      case 'PlaySquare': return <PlaySquare size={size} strokeWidth={strokeWidth} />;
      case 'User': return <User size={size} strokeWidth={strokeWidth} />;
      case 'Send': return <Send size={size} strokeWidth={strokeWidth} />;
      default: return <Home size={size} strokeWidth={strokeWidth} />;
    }
  };

  const handleTabClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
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
    <nav className="fixed bottom-0 inset-x-0 z-50 md:hidden pointer-events-none pb-safe px-3 mb-2">
      <div className="pointer-events-auto max-w-md mx-auto liquid-glass-elevated rounded-3xl p-1.5 shadow-2xl flex items-center justify-around border border-white/95">
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.href.substring(1);
          return (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleTabClick(e, item.href)}
              className={`flex flex-col items-center justify-center flex-1 py-1.5 rounded-2xl transition-all duration-200 min-h-[48px] select-none ${
                isActive
                  ? 'bg-obsidian text-white shadow-sm'
                  : 'text-obsidian/60 hover:text-obsidian active:scale-95'
              }`}
            >
              {getIcon(item.iconName, isActive)}
              <span className={`text-[10px] tracking-tight mt-0.5 ${isActive ? 'font-bold' : 'font-medium'}`}>
                {item.name}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
};
