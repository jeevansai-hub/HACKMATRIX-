import React from 'react';
import { Badge } from './Badge';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  badgeVariant?: 'blue' | 'purple' | 'cyan' | 'gold' | 'red' | 'green' | 'outline' | 'orange' | 'dark';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  center = true,
  badgeVariant = 'orange',
}) => {
  return (
    <div className={`mb-12 sm:mb-16 ${center ? 'text-center max-w-3xl mx-auto' : 'max-w-2xl'}`}>
      <div className="mb-3">
        <Badge variant={badgeVariant}>{eyebrow}</Badge>
      </div>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold tracking-tight text-ink uppercase">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-graphite font-sans leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};
