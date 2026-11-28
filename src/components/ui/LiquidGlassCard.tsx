import React from 'react';

interface LiquidGlassCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'standard' | 'subtle' | 'elevated' | 'dark';
  hoverEffect?: boolean;
  overflowHidden?: boolean;
  onClick?: () => void;
}

export const LiquidGlassCard: React.FC<LiquidGlassCardProps> = ({
  children,
  className = '',
  variant = 'standard',
  hoverEffect = false,
  overflowHidden = true,
  onClick
}) => {
  const variantClasses = {
    standard: 'liquid-glass',
    subtle: 'liquid-glass-subtle',
    elevated: 'liquid-glass-elevated',
    dark: 'liquid-glass-dark text-white'
  }[variant];

  const hoverClasses = hoverEffect
    ? 'transition-all duration-300 hover:-translate-y-1.5 hover:shadow-liquid-hover cursor-pointer'
    : 'transition-shadow duration-300';

  const isOverflowHidden = overflowHidden && !className.includes('overflow-visible');

  return (
    <div
      onClick={onClick}
      className={`relative rounded-3xl ${isOverflowHidden ? 'overflow-hidden' : ''} ${variantClasses} ${hoverClasses} ${className}`}
    >
      {/* Specular top border highlight simulation */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent opacity-80 pointer-events-none" />
      
      {/* Soft inner content */}
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </div>
  );
};
