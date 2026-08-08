import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Trophy, Award, Medal, Sparkles, ArrowRight } from 'lucide-react';
import { PRIZES, SITE_CONFIG } from '../../config/site';

interface PrizeSectionProps {
  onRegisterClick: () => void;
}

export const PrizeSection: React.FC<PrizeSectionProps> = ({ onRegisterClick }) => {
  return (
    <section id="prizes" className="py-20 sm:py-28 relative bg-ink text-bone border-b border-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-2.5 py-0.5 bg-signal-orange text-ink font-mono text-xs font-bold uppercase tracking-wider mb-3">
            06 // PRIZE POOL
          </span>
          <h2 className="text-4xl sm:text-6xl font-display font-extrabold text-bone uppercase tracking-tight">
            Build. Compete. Win.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-bone/70 font-sans">
            Compete for exciting prizes from a total prize pool of {SITE_CONFIG.prizePool}.
          </p>
        </div>

        {/* Hero Prize Showcase Banner */}
        <div className="max-w-4xl mx-auto mb-12">
          <Card hoverEffect={false} dark={true} className="p-8 sm:p-12 text-center border-white/20 bg-ink-soft relative">
            <div className="inline-flex items-center justify-center p-4 rounded-sm bg-signal-orange text-ink mb-6 shadow-physical">
              <Trophy className="w-12 h-12" />
            </div>

            <span className="block font-mono text-xs text-signal-orange font-bold uppercase tracking-widest mb-2">
              TOTAL PRIZE POOL
            </span>

            <h3 className="text-5xl sm:text-7xl font-display font-black text-signal-orange tracking-tight mb-4">
              {SITE_CONFIG.prizePool}
            </h3>

            <p className="text-base sm:text-lg text-bone/80 max-w-xl mx-auto mb-8 font-sans">
              Exciting Cash Awards, Trophies, Certificates of Excellence, and IEEE CIS SBC Special Commendations for top performing teams.
            </p>

            <Button variant="gold" size="lg" onClick={onRegisterClick} icon={<ArrowRight className="w-5 h-5" />}>
              I'M READY TO COMPETE →
            </Button>
          </Card>
        </div>

        {/* Prize Breakdown Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {PRIZES.slice(1).map((prize, idx) => (
            <Card key={idx} hoverEffect={true} dark={true} className="p-6 border-white/15 text-center flex flex-col justify-between bg-ink-soft">
              <div>
                <div className="p-3 rounded-sm bg-white/10 text-signal-orange inline-flex mb-4">
                  {idx === 0 ? (
                    <Award className="w-6 h-6" />
                  ) : idx === 1 ? (
                    <Medal className="w-6 h-6 text-cyan-300" />
                  ) : (
                    <Sparkles className="w-6 h-6" />
                  )}
                </div>

                <h4 className="text-lg font-display font-extrabold text-bone mb-2 uppercase tracking-wide">
                  {prize.title}
                </h4>

                <span className="block text-sm font-mono font-bold text-signal-orange mb-3">
                  {prize.amount}
                </span>

                <p className="text-xs text-bone/70 leading-relaxed font-sans">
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
