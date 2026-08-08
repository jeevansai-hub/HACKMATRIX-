import React from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { WHY_PARTICIPATE } from '../../config/site';

export const WhyParticipateSection: React.FC = () => {
  return (
    <section className="py-20 bg-surface/30 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="WHY HACKMATRIX"
          title="Innovate. Collaborate. Code. Impact. Win."
          subtitle="Five foundational pillars driving the HackMatrix 1.0 experience."
          badgeVariant="purple"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {WHY_PARTICIPATE.map((pillar) => (
            <div
              key={pillar.number}
              className="glass-panel glass-panel-hover rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between group border-white/10"
            >
              {/* Top Accent Bar */}
              <div className={`h-1.5 w-12 rounded-full bg-gradient-to-r ${pillar.gradient} mb-6 group-hover:w-full transition-all duration-300`} />

              <div>
                {/* Number Badge */}
                <span className="text-4xl font-mono font-bold text-white/20 group-hover:text-cyan-400/40 transition-colors block mb-2">
                  {pillar.number}
                </span>

                {/* Title */}
                <h3 className="text-xl font-display font-bold text-white tracking-wide uppercase mb-1">
                  {pillar.title}
                </h3>

                {/* Tagline */}
                <p className="text-xs font-mono font-semibold text-cyan-400 mb-3">
                  {pillar.tagline}
                </p>

                {/* Description */}
                <p className="text-xs font-sans text-gray-400 leading-relaxed">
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
