import React from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Trophy, Award, Medal, Sparkles, ArrowRight } from 'lucide-react';
import { PRIZES, SITE_CONFIG } from '../../config/site';

interface PrizeSectionProps {
  onRegisterClick: () => void;
}

export const PrizeSection: React.FC<PrizeSectionProps> = ({ onRegisterClick }) => {
  return (
    <section id="prizes" className="py-20 sm:py-28 relative overflow-hidden bg-surface/40 border-t border-white/5">
      {/* Gold Ambient Glow Background */}
      <div className="glow-ambient w-[500px] h-[500px] bg-amber-500/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          eyebrow="PRIZE POOL"
          title="Build. Compete. Win."
          subtitle={`Compete for exciting prizes from a total prize pool of ${SITE_CONFIG.prizePool}.`}
          badgeVariant="gold"
        />

        {/* Hero Prize Showcase Banner */}
        <div className="max-w-4xl mx-auto mb-12">
          <Card hoverEffect={false} glow={true} className="p-8 sm:p-12 text-center border-amber-400/30 bg-gradient-to-b from-amber-500/10 to-surface-card relative">
            <div className="inline-flex items-center justify-center p-4 rounded-full bg-amber-500/20 text-amber-300 mb-6 shadow-xl shadow-amber-500/20">
              <Trophy className="w-12 h-12" />
            </div>

            <span className="block font-mono text-xs text-amber-300 font-bold uppercase tracking-widest mb-2">
              TOTAL PRIZE POOL
            </span>

            <h3 className="text-5xl sm:text-7xl font-display font-bold text-gradient-gold tracking-tight mb-4">
              {SITE_CONFIG.prizePool}
            </h3>

            <p className="text-base sm:text-lg font-sans text-gray-300 max-w-xl mx-auto mb-8 font-medium">
              Exciting Cash Awards, Trophies, Certificates of Excellence, and IEEE CIS SBC Special Commendations for top performing teams.
            </p>

            <Button variant="gold" size="lg" onClick={onRegisterClick} icon={<ArrowRight className="w-5 h-5" />}>
              I'M READY TO COMPETE
            </Button>
          </Card>
        </div>

        {/* Prize Breakdown Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {PRIZES.slice(1).map((prize, idx) => (
            <Card key={idx} hoverEffect={true} className="p-6 border-white/10 text-center flex flex-col justify-between">
              <div>
                <div className="p-3 rounded-xl bg-white/5 inline-flex mb-4">
                  {idx === 0 ? (
                    <Award className="w-6 h-6 text-amber-400" />
                  ) : idx === 1 ? (
                    <Medal className="w-6 h-6 text-cyan-400" />
                  ) : (
                    <Sparkles className="w-6 h-6 text-purple-400" />
                  )}
                </div>

                <h4 className="text-lg font-display font-bold text-white mb-2 uppercase tracking-wide">
                  {prize.title}
                </h4>

                <span className="block text-sm font-mono font-bold text-cyan-400 mb-3">
                  {prize.amount}
                </span>

                <p className="text-xs font-sans text-gray-400 leading-relaxed">
                  {prize.desc}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
