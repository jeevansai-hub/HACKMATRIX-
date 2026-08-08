import React from 'react';
import { Lightbulb, UsersRound, Code2, Target, Trophy, ArrowRight } from 'lucide-react';
import { WHY_PARTICIPATE } from '../../config/site';

const iconMap: Record<number, React.ReactNode> = {
  0: <Lightbulb className="w-5 h-5 text-cyan-400" aria-hidden="true" />,
  1: <UsersRound className="w-5 h-5 text-purple-400" aria-hidden="true" />,
  2: <Code2 className="w-6 h-6 text-amber-400" aria-hidden="true" />,
  3: <Target className="w-5 h-5 text-pink-400" aria-hidden="true" />,
  4: <Trophy className="w-5 h-5 text-amber-400" aria-hidden="true" />,
};

export const WhyParticipateSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 relative bg-surface-card/30 border-t border-white/10">
      {/* Editorial Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-8">
          <span className="font-mono text-xs font-bold text-cyan-400 tracking-wider uppercase">
            02 / WHY HACKMATRIX
          </span>
          <span className="font-mono text-xs text-gray-500 uppercase tracking-widest hidden sm:inline">
            HACKMATRIX 1.0 / MANIFESTO
          </span>
        </div>

        <h2 className="text-4xl sm:text-6xl md:text-7xl font-display font-bold text-white uppercase tracking-tight max-w-4xl leading-[1.05] mb-4">
          BUILD SOMETHING THAT MATTERS.
        </h2>
        <p className="text-base sm:text-lg font-sans text-gray-400 max-w-2xl">
          Five foundational stages driving the HackMatrix 1.0 participant experience.
        </p>
      </div>

      {/* Asymmetric Editorial Narrative Layout */}
      <ol className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Pillar 01 — INNOVATE (Top Left) */}
        <li className="lg:col-span-6 border-t border-white/10 pt-6 space-y-4 group">
          <div className="flex items-center justify-between">
            <span className="font-mono text-4xl sm:text-5xl font-bold text-cyan-400">
              01
            </span>
            <div className="p-2 rounded-lg bg-white/5">
              {iconMap[0]}
            </div>
          </div>
          <div>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white uppercase tracking-tight mb-1 group-hover:text-cyan-300 transition-colors">
              {WHY_PARTICIPATE[0].title}
            </h3>
            <span className="block font-mono text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-3">
              {WHY_PARTICIPATE[0].tagline}
            </span>
            <p className="text-sm font-sans text-gray-400 leading-relaxed max-w-md">
              {WHY_PARTICIPATE[0].desc}
            </p>
          </div>
        </li>

        {/* Pillar 02 — COLLABORATE (Top Right) */}
        <li className="lg:col-span-6 border-t border-white/10 pt-6 space-y-4 group">
          <div className="flex items-center justify-between">
            <span className="font-mono text-4xl sm:text-5xl font-bold text-purple-400">
              02
            </span>
            <div className="p-2 rounded-lg bg-white/5">
              {iconMap[1]}
            </div>
          </div>
          <div>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white uppercase tracking-tight mb-1 group-hover:text-purple-300 transition-colors">
              {WHY_PARTICIPATE[1].title}
            </h3>
            <span className="block font-mono text-xs font-semibold text-purple-400 uppercase tracking-wider mb-3">
              {WHY_PARTICIPATE[1].tagline}
            </span>
            <p className="text-sm font-sans text-gray-400 leading-relaxed max-w-md">
              {WHY_PARTICIPATE[1].desc}
            </p>
          </div>
        </li>

        {/* Pillar 03 — CODE (Central Prominent Midpoint Block) */}
        <li className="lg:col-span-12 border border-brand-purple/30 bg-gradient-to-r from-brand-blue/10 via-brand-purple/10 to-brand-magenta/10 p-8 sm:p-12 rounded-2xl my-4 group relative overflow-hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="font-mono text-5xl sm:text-6xl font-bold text-amber-400">
                  03
                </span>
                <span className="font-mono text-xs font-bold text-amber-300 uppercase tracking-widest bg-amber-500/15 px-3 py-1 rounded border border-amber-500/30">
                  CORE BUILD MIDPOINT
                </span>
              </div>
              <h3 className="text-3xl sm:text-5xl font-display font-bold text-white uppercase tracking-tight group-hover:text-amber-300 transition-colors">
                {WHY_PARTICIPATE[2].title}
              </h3>
              <span className="block font-mono text-sm font-semibold text-amber-300 uppercase tracking-wider">
                {WHY_PARTICIPATE[2].tagline}
              </span>
              <p className="text-base font-sans text-gray-300 leading-relaxed">
                {WHY_PARTICIPATE[2].desc}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-amber-500/20 text-amber-300 self-start md:self-center shadow-xl shadow-amber-500/10">
              {iconMap[2]}
            </div>
          </div>
        </li>

        {/* Pillar 04 — IMPACT (Bottom Left) */}
        <li className="lg:col-span-6 border-t border-white/10 pt-6 space-y-4 group">
          <div className="flex items-center justify-between">
            <span className="font-mono text-4xl sm:text-5xl font-bold text-pink-400">
              04
            </span>
            <div className="p-2 rounded-lg bg-white/5">
              {iconMap[3]}
            </div>
          </div>
          <div>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white uppercase tracking-tight mb-1 group-hover:text-pink-300 transition-colors">
              {WHY_PARTICIPATE[3].title}
            </h3>
            <span className="block font-mono text-xs font-semibold text-pink-400 uppercase tracking-wider mb-3">
              {WHY_PARTICIPATE[3].tagline}
            </span>
            <p className="text-sm font-sans text-gray-400 leading-relaxed max-w-md">
              {WHY_PARTICIPATE[3].desc}
            </p>
          </div>
        </li>

        {/* Pillar 05 — WIN (Bottom Right) */}
        <li className="lg:col-span-6 border-t border-white/10 pt-6 space-y-4 group">
          <div className="flex items-center justify-between">
            <span className="font-mono text-4xl sm:text-5xl font-bold text-amber-400">
              05
            </span>
            <div className="p-2 rounded-lg bg-white/5">
              {iconMap[4]}
            </div>
          </div>
          <div>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white uppercase tracking-tight mb-1 group-hover:text-amber-300 transition-colors">
              {WHY_PARTICIPATE[4].title}
            </h3>
            <span className="block font-mono text-xs font-semibold text-amber-400 uppercase tracking-wider mb-3">
              {WHY_PARTICIPATE[4].tagline}
            </span>
            <p className="text-sm font-sans text-gray-400 leading-relaxed max-w-md">
              {WHY_PARTICIPATE[4].desc}
            </p>
          </div>
        </li>
      </ol>

      {/* Transition to Next Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-white/10 flex items-center justify-between font-mono text-xs">
        <span className="text-gray-500 uppercase tracking-wider">02 / FIVE STAGES COMPLETE</span>
        <a href="#domains" className="text-cyan-400 hover:text-white font-bold inline-flex items-center gap-2 transition-colors">
          <span>NEXT: WHAT WILL YOU BUILD?</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
};
