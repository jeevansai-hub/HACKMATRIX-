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
    <section className="py-20 sm:py-28 relative overflow-hidden bg-tech-grid border-t border-white/5">
      {/* Background Lighting Glow */}
      <div className="glow-ambient w-[600px] h-[600px] bg-brand-blue/20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Card hoverEffect={false} glow={true} className="p-8 sm:p-14 text-center border-brand-blue/40 bg-gradient-to-b from-brand-blue/15 via-surface-card to-surface-card">
          <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-brand-gradient text-white mb-6 shadow-xl shadow-brand-blue/30">
            <Rocket className="w-10 h-10 animate-bounce" />
          </div>

          <span className="block font-mono text-xs text-cyan-400 font-bold uppercase tracking-widest mb-2">
            REGISTRATIONS CLOSING SOON
          </span>

          <h2 className="text-4xl sm:text-6xl font-display font-bold text-white uppercase tracking-tight mb-4">
            READY TO BUILD?
          </h2>

          <p className="text-base sm:text-xl font-sans text-gray-300 max-w-2xl mx-auto mb-8 leading-relaxed font-medium">
            Bring your ideas. Build with your team. Solve real-world challenges. Make a lasting technological impact at HackMatrix 1.0.
          </p>

          {/* Key Event Badges */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-10 text-xs font-mono text-gray-300">
            <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-cyan-400" />
              {SITE_CONFIG.dates}
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-purple-400" />
              VIIT, VISAKHAPATNAM
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 flex items-center gap-1.5">
              <Trophy className="w-3.5 h-3.5 text-amber-400" />
              {SITE_CONFIG.prizePool} PRIZE POOL
            </span>
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={onRegisterClick}
              icon={<ArrowRight className="w-5 h-5" />}
            >
              REGISTER FOR HACKMATRIX 1.0
            </Button>

            <a href="#domains" className="w-full sm:w-auto">
              <Button
                variant="secondary"
                size="lg"
                fullWidth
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
