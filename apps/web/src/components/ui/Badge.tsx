import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'blue' | 'purple' | 'cyan' | 'gold' | 'red' | 'green' | 'outline' | 'orange' | 'dark';
  icon?: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'orange',
  icon,
  className = '',
}) => {
  const variantStyles = {
    orange: 'bg-signal-orange/10 text-signal-orange border-signal-orange/30',
    blue: 'bg-cobalt/10 text-cobalt border-cobalt/30',
    purple: 'bg-ink text-bone border-ink',
    cyan: 'bg-stone text-ink border-stone-border',
    gold: 'bg-amber-500/15 text-amber-700 border-amber-500/40',
    red: 'bg-red-500/10 text-red-600 border-red-500/30',
    green: 'bg-emerald-600/15 text-emerald-700 border-emerald-600/30',
    dark: 'bg-white/10 text-bone border-white/20',
    outline: 'bg-transparent text-ink border-stone-border',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[11px] font-mono tracking-wider font-bold rounded-sm border uppercase ${variantStyles[variant]} ${className}`}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
