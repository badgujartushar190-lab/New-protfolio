import React from 'react';

interface LiquidButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'frosted' | 'violet' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  className?: string;
}

export const LiquidButton: React.FC<LiquidButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  className = '',
  disabled,
  ...props
}) => {
  const sizeClasses = {
    sm: 'px-4 py-2 text-xs font-semibold tracking-wide min-h-[38px]',
    md: 'px-6 py-2.5 text-sm font-semibold tracking-wide min-h-[44px]', // iOS touch target 44px+
    lg: 'px-8 py-3.5 text-base font-bold tracking-wide min-h-[50px]'
  }[size];

  const variantClasses = {
    primary: 'bg-obsidian text-white hover:bg-obsidian/90 active:scale-[0.98] shadow-pill hover:shadow-lg border border-white/10',
    frosted: 'bg-white/85 text-obsidian hover:bg-white active:scale-[0.98] border border-white/90 shadow-liquid-sm hover:shadow-liquid backdrop-blur-xl',
    violet: 'bg-gradient-to-r from-royalViolet to-royalViolet-dark text-white hover:opacity-95 active:scale-[0.98] shadow-glow-violet border border-white/20',
    ghost: 'bg-transparent text-obsidian hover:bg-black/5 active:scale-[0.98]'
  }[variant];

  return (
    <button
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-full transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none ${sizeClasses} ${variantClasses} ${className}`}
      {...props}
    >
      {icon && iconPosition === 'left' && <span className="flex-shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="flex-shrink-0">{icon}</span>}
    </button>
  );
};
