import React from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { HOW_IT_WORKS } from '../../config/site';

export const HowItWorksSection: React.FC = () => {
  return (
    <section className="py-20 bg-surface/30 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="PARTICIPANT JOURNEY"
          title="How HackMatrix Works"
          subtitle="From registration to presentation, here is your 6-step journey at HackMatrix 1.0."
          badgeVariant="blue"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
          {HOW_IT_WORKS.map((step) => (
            <div
              key={step.step}
              className="glass-panel rounded-2xl p-6 border border-white/10 relative hover:border-brand-blue/40 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl font-mono font-black text-brand-cyan">
                  {step.step}
                </span>
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              </div>

              <h3 className="text-xl font-bold text-white mb-2">
                {step.title}
              </h3>

              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
