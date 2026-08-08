import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'blue' | 'purple' | 'cyan' | 'gold' | 'red' | 'green' | 'outline';
  icon?: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'blue',
  icon,
  className = '',
}) => {
  const variantStyles = {
    blue: 'bg-brand-blue/15 text-brand-cyan border-brand-blue/30',
    purple: 'bg-brand-purple/15 text-purple-300 border-brand-purple/30',
    cyan: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    gold: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    red: 'bg-red-500/15 text-red-300 border-red-500/30',
    green: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    outline: 'bg-transparent text-gray-300 border-white/10',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono tracking-wider font-semibold rounded-full border backdrop-blur-md uppercase ${variantStyles[variant]} ${className}`}
    >
      {icon && <span>{icon}</span>}
      {children}
    </span>
  );
};
