import React from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { HOW_IT_WORKS } from '../../config/site';

export const HowItWorksSection: React.FC = () => {
  return (
    <section className="py-20 bg-bone relative border-b border-stone-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="04 // PROCESS FLOW"
          title="How HackMatrix Works"
          subtitle="From registration to presentation, here is your 6-step journey at HackMatrix 1.0."
          badgeVariant="orange"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HOW_IT_WORKS.map((step) => (
            <div
              key={step.step}
              className="editorial-card editorial-card-hover p-6 rounded-sm border-stone-border"
            >
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-stone-border">
                <span className="text-3xl font-mono font-black text-signal-orange">
                  {step.step}
                </span>
                <span className="text-[10px] font-mono text-graphite uppercase font-bold">
                  PHASE //{step.step}
                </span>
              </div>

              <h3 className="text-xl font-display font-extrabold text-ink mb-2 uppercase">
                {step.title}
              </h3>

              <p className="text-xs sm:text-sm text-graphite leading-relaxed font-sans">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
