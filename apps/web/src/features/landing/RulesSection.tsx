import React from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Card } from '../../components/ui/Card';
import { RULES, SITE_CONFIG } from '../../config/site';
import { CheckCircle2, ShieldAlert } from 'lucide-react';

export const RulesSection: React.FC = () => {
  return (
    <section id="rules" className="py-20 sm:py-28 relative bg-bone border-b border-stone-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="07 // SPECIFICATION & RULES"
          title="Guidelines & Eligibility"
          subtitle="Clear rules ensuring a fair, collaborative, and competitive environment."
          badgeVariant="orange"
        />

        {/* Quick Snapshot Spec Boxes */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto mb-12">
          <div className="bg-stone p-4 rounded-sm text-center border border-stone-border shadow-physical-sm">
            <span className="text-[10px] font-mono text-graphite uppercase font-bold block mb-1">TEAM SIZE</span>
            <span className="text-lg font-mono font-bold text-ink">{SITE_CONFIG.teamSize}</span>
          </div>

          <div className="bg-stone p-4 rounded-sm text-center border border-stone-border shadow-physical-sm">
            <span className="text-[10px] font-mono text-graphite uppercase font-bold block mb-1">REGISTRATION FEE</span>
            <span className="text-lg font-mono font-bold text-signal-orange">{SITE_CONFIG.fee}</span>
          </div>

          <div className="bg-stone p-4 rounded-sm text-center border border-stone-border shadow-physical-sm">
            <span className="text-[10px] font-mono text-graphite uppercase font-bold block mb-1">DURATION</span>
            <span className="text-lg font-mono font-bold text-cobalt">2 Days (On-Site)</span>
          </div>

          <div className="bg-stone p-4 rounded-sm text-center border border-stone-border shadow-physical-sm">
            <span className="text-[10px] font-mono text-graphite uppercase font-bold block mb-1">VENUE</span>
            <span className="text-lg font-mono font-bold text-ink">VIIT Duvvada</span>
          </div>
        </div>

        {/* Rules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {RULES.map((rule, idx) => (
            <Card key={idx} hoverEffect={true} className="p-6 border-stone-border bg-stone">
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-sm bg-signal-orange text-ink mt-1 flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-graphite uppercase font-bold block">
                    RULE // 0{idx + 1}
                  </span>
                  <h4 className="text-lg font-display font-extrabold text-ink mb-2 uppercase">
                    {rule.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-graphite leading-relaxed font-sans">
                    {rule.desc}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Integrity Notice Banner */}
        <div className="max-w-4xl mx-auto mt-10 p-6 rounded-sm bg-stone border border-stone-border flex items-center gap-4">
          <ShieldAlert className="w-8 h-8 text-signal-orange flex-shrink-0 hidden sm:block" />
          <div>
            <span className="text-xs font-mono font-bold text-signal-orange uppercase tracking-wider block mb-1">
              IMPORTANT NOTE ON INTEGRITY
            </span>
            <p className="text-xs sm:text-sm text-graphite font-sans leading-relaxed">
              Plagiarism, non-consensual reuse of pre-built commercial templates, or unethical behavior will lead to immediate disqualification by the jury committee.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
