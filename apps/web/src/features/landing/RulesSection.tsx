import React from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Card } from '../../components/ui/Card';
import { RULES, SITE_CONFIG } from '../../config/site';
import { CheckCircle2, ShieldAlert } from 'lucide-react';

export const RulesSection: React.FC = () => {
  return (
    <section id="rules" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="RULES & PARTICIPATION"
          title="Guidelines & Eligibility"
          subtitle="Clear rules ensuring a fair, collaborative, and competitive environment."
          badgeVariant="red"
        />

        {/* Quick Snapshot Specs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto mb-12">
          <div className="glass-panel p-4 rounded-xl text-center border-white/10">
            <span className="text-[10px] font-mono text-gray-400 uppercase block mb-1">TEAM SIZE</span>
            <span className="text-lg font-bold text-white">{SITE_CONFIG.teamSize}</span>
          </div>

          <div className="glass-panel p-4 rounded-xl text-center border-white/10">
            <span className="text-[10px] font-mono text-gray-400 uppercase block mb-1">REGISTRATION FEE</span>
            <span className="text-lg font-bold text-cyan-300">{SITE_CONFIG.fee}</span>
          </div>

          <div className="glass-panel p-4 rounded-xl text-center border-white/10">
            <span className="text-[10px] font-mono text-gray-400 uppercase block mb-1">DURATION</span>
            <span className="text-lg font-bold text-purple-300">2 Days (On-Site)</span>
          </div>

          <div className="glass-panel p-4 rounded-xl text-center border-white/10">
            <span className="text-[10px] font-mono text-gray-400 uppercase block mb-1">VENUE</span>
            <span className="text-lg font-bold text-emerald-300">VIIT Duvvada</span>
          </div>
        </div>

        {/* Rules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {RULES.map((rule, idx) => (
            <Card key={idx} hoverEffect={true} className="p-6 border-white/10 hover:border-brand-red/40">
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-red-500/10 text-red-400 mt-1 flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-2">
                    {rule.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                    {rule.desc}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Code of Conduct Banner */}
        <div className="max-w-4xl mx-auto mt-10 p-6 rounded-2xl glass-panel border-amber-500/20 bg-amber-500/5 flex items-center gap-4">
          <ShieldAlert className="w-8 h-8 text-amber-400 flex-shrink-0 hidden sm:block" />
          <div>
            <span className="text-xs font-mono font-bold text-amber-300 uppercase tracking-wider block mb-1">
              IMPORTANT NOTE ON INTEGRITY
            </span>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              Plagiarism, non-consensual reuse of pre-built commercial templates, or unethical behavior will lead to immediate disqualification by the jury committee.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
