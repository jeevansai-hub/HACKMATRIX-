import React from 'react';
import { Badge } from './Badge';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  badgeVariant?: 'blue' | 'purple' | 'cyan' | 'gold' | 'red';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  center = true,
  badgeVariant = 'blue',
}) => {
  return (
    <div className={`mb-12 sm:mb-16 ${center ? 'text-center max-w-3xl mx-auto' : 'max-w-2xl'}`}>
      <div className="mb-3">
        <Badge variant={badgeVariant}>{eyebrow}</Badge>
      </div>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold tracking-tight text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg font-sans text-gray-400 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};
