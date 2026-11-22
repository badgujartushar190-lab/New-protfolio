import React from 'react';

interface LiquidBadgeProps {
  children: React.ReactNode;
  icon?: React.ReactNode;
  variant?: 'frosted' | 'violet' | 'blue' | 'dark' | 'success';
  size?: 'xs' | 'sm' | 'md';
  className?: string;
}

export const LiquidBadge: React.FC<LiquidBadgeProps> = ({
  children,
  icon,
  variant = 'frosted',
  size = 'sm',
  className = ''
}) => {
  const sizeClasses = {
    xs: 'px-2 py-0.5 text-[10px] tracking-wider font-semibold',
    sm: 'px-3 py-1 text-xs font-semibold tracking-wide',
    md: 'px-3.5 py-1.5 text-xs font-bold tracking-wider'
  }[size];

  const variantClasses = {
    frosted: 'bg-white/80 text-obsidian border border-white/90 shadow-sm backdrop-blur-md',
    violet: 'bg-royalViolet/10 text-royalViolet border border-royalViolet/20 backdrop-blur-md',
    blue: 'bg-electricBlue/10 text-electricBlue border border-electricBlue/20 backdrop-blur-md',
    dark: 'bg-obsidian/90 text-white/90 border border-white/10 shadow-inner backdrop-blur-md',
    success: 'bg-emerald-50 text-emerald-600 border border-emerald-200 backdrop-blur-md'
  }[variant];

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full ${sizeClasses} ${variantClasses} ${className}`}>
      {icon && <span className="flex-shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
