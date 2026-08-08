import React from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { WHY_PARTICIPATE } from '../../config/site';

export const WhyParticipateSection: React.FC = () => {
  return (
    <section className="py-20 bg-bone relative border-b border-stone-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="02 // WHY HACKMATRIX"
          title="Innovate. Collaborate. Code. Impact. Win."
          subtitle="Five foundational pillars driving the HackMatrix 1.0 experience."
          badgeVariant="orange"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {WHY_PARTICIPATE.map((pillar) => (
            <div
              key={pillar.number}
              className="editorial-card editorial-card-hover p-6 rounded-sm relative flex flex-col justify-between group border-stone-border"
            >
              {/* Top Accent Bar */}
              <div className="h-1.5 w-10 bg-signal-orange mb-6 group-hover:w-full transition-all duration-300" />

              <div>
                {/* Large Number Display */}
                <span className="text-4xl font-display font-black text-ink/20 group-hover:text-signal-orange transition-colors block mb-2">
                  {pillar.number}
                </span>

                {/* Title */}
                <h3 className="text-xl font-display font-extrabold text-ink tracking-wide uppercase mb-1">
                  {pillar.title}
                </h3>

                {/* Tagline */}
                <p className="text-xs font-mono font-bold text-cobalt mb-3">
                  {pillar.tagline}
                </p>

                {/* Description */}
                <p className="text-xs text-graphite leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
