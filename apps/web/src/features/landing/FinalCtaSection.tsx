import React from 'react';
import { ArrowRight, ChevronDown, Rocket, Trophy, Calendar, MapPin } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { SITE_CONFIG } from '../../config/site';

interface FinalCtaSectionProps {
  onRegisterClick: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ onRegisterClick }) => {
  return (
    <section className="py-20 sm:py-28 relative overflow-hidden bg-ink text-bone border-b border-ink">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Card hoverEffect={false} dark={true} className="p-8 sm:p-14 text-center border-white/20 bg-ink-soft">
          <div className="inline-flex items-center justify-center p-4 rounded-sm bg-signal-orange text-ink mb-6 shadow-physical">
            <Rocket className="w-10 h-10" />
          </div>

          <span className="block font-mono text-xs text-signal-orange font-bold uppercase tracking-widest mb-2">
            REGISTRATIONS CLOSING SOON
          </span>

          <h2 className="text-4xl sm:text-6xl font-display font-black text-bone uppercase tracking-tight mb-4">
            READY TO BUILD?
          </h2>

          <p className="text-base sm:text-xl text-bone/80 max-w-2xl mx-auto mb-8 leading-relaxed font-sans">
            Bring your ideas. Build with your team. Solve real-world challenges. Make a lasting technological impact at HackMatrix 1.0.
          </p>

          {/* Key Event Badges */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-10 text-xs font-mono text-bone/80">
            <span className="px-3 py-1.5 rounded-sm bg-white/10 border border-white/20 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-signal-orange" />
              {SITE_CONFIG.dates}
            </span>
            <span className="px-3 py-1.5 rounded-sm bg-white/10 border border-white/20 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-cyan-300" />
              VIIT, VISAKHAPATNAM
            </span>
            <span className="px-3 py-1.5 rounded-sm bg-white/10 border border-white/20 flex items-center gap-1.5">
              <Trophy className="w-3.5 h-3.5 text-signal-orange" />
              {SITE_CONFIG.prizePool} PRIZE POOL
            </span>
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <Button
              variant="gold"
              size="lg"
              fullWidth
              onClick={onRegisterClick}
              icon={<ArrowRight className="w-5 h-5" />}
            >
              REGISTER FOR HACKMATRIX 1.0
            </Button>

            <a href="#domains" className="w-full sm:w-auto">
              <Button
                variant="ghost"
                size="lg"
                fullWidth
                className="text-bone hover:text-signal-orange"
                icon={<ChevronDown className="w-5 h-5" />}
              >
                EXPLORE DOMAINS
              </Button>
            </a>
          </div>
        </Card>
      </div>
    </section>
  );
};
