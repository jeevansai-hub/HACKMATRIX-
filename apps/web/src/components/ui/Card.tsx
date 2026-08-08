import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  glow?: boolean;
  dark?: boolean;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hoverEffect = true,
  glow = false,
  dark = false,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={`rounded-sm p-6 relative overflow-hidden transition-all duration-200 ${
        dark
          ? 'bg-ink text-bone border border-white/10 shadow-physical'
          : 'editorial-card'
      } ${
        hoverEffect ? 'editorial-card-hover cursor-pointer' : ''
      } ${
        glow ? 'border-signal-orange border-2 shadow-physical-orange' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};
