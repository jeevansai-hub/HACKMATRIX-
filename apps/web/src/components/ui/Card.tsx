import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  glow?: boolean;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hoverEffect = true,
  glow = false,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={`glass-panel rounded-2xl p-6 relative overflow-hidden ${
        hoverEffect ? 'glass-panel-hover cursor-pointer' : ''
      } ${
        glow ? 'border-brand-cyan/40 shadow-lg shadow-brand-blue/15' : ''
      } ${className}`}
    >
      {glow && (
        <div className="absolute -right-12 -top-12 w-32 h-32 bg-brand-blue/20 rounded-full blur-2xl pointer-events-none" />
      )}
      {children}
    </div>
  );
};
