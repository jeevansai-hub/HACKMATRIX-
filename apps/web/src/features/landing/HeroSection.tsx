import React from 'react';
import { ArrowRight, Calendar, MapPin, Trophy, Users, ShieldCheck } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { EventCountdown } from '../../components/ui/EventCountdown';
import { MatrixCoreCanvas } from '../../components/canvas/MatrixCoreCanvas';
import { SITE_CONFIG } from '../../config/site';

interface HeroSectionProps {
  onRegisterClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onRegisterClick }) => {
  return (
    <section className="relative min-h-[85vh] flex items-center pt-8 pb-16 overflow-hidden bg-print-grid border-b border-stone-border">
      {/* Physical Industrial 3D Geometric Block */}
      <MatrixCoreCanvas />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-3xl">
          {/* Eyebrow Institutional Attribution */}
          <div className="inline-flex flex-wrap items-center gap-2 mb-6">
            <Badge variant="orange" icon={<ShieldCheck className="w-3.5 h-3.5" />}>
              01 / DEPARTMENT OF AI & DATA SCIENCE
            </Badge>
            <span className="text-xs text-graphite font-mono hidden sm:inline">•</span>
            <span className="text-xs font-mono text-graphite">
              VIIT NAAC A+ INSTITUTION
            </span>
          </div>

          {/* Associations Sub-label */}
          <p className="text-xs sm:text-sm text-cobalt font-mono mb-4 tracking-wide uppercase font-bold">
            In Association with Matrix Club & IEEE CIS SBC
          </p>

          {/* Massive Stacked Editorial Display Title */}
          <div className="mb-6">
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-extrabold tracking-tighter uppercase leading-[0.9] text-ink">
              HACK
              <br />
              <span className="text-ink">MATRIX</span>
              <span className="font-mono text-3xl sm:text-5xl text-signal-orange ml-3 inline-block align-baseline font-bold">
                ■ 1.0
              </span>
            </h1>
          </div>

          {/* Tagline */}
          <p className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold tracking-tight text-ink uppercase mb-6">
            BUILD TODAY. <span className="text-signal-orange">SECURE TOMORROW.</span>
          </p>

          {/* Subtitle / Description */}
          <p className="text-base sm:text-lg text-graphite mb-8 leading-relaxed font-sans max-w-xl">
            A 2-day national hackathon bringing together visionary coders, designers, and innovators to solve critical real-world challenges across AI, Cloud, Cybersecurity, and Robotics.
          </p>

          {/* Quick Event Snapshot Metadata Tags */}
          <div className="flex flex-wrap items-center gap-3 mb-6 font-mono text-xs text-ink">
            <div className="bg-stone border border-stone-border px-3 py-1.5 rounded-sm flex items-center gap-1.5 font-bold shadow-physical-sm">
              <Calendar className="w-4 h-4 text-signal-orange" />
              <span>{SITE_CONFIG.dates}</span>
            </div>

            <div className="bg-stone border border-stone-border px-3 py-1.5 rounded-sm flex items-center gap-1.5 font-bold shadow-physical-sm">
              <MapPin className="w-4 h-4 text-cobalt" />
              <span>{SITE_CONFIG.venue}</span>
            </div>

            <div className="bg-stone border border-stone-border px-3 py-1.5 rounded-sm flex items-center gap-1.5 font-bold shadow-physical-sm">
              <Users className="w-4 h-4 text-ink" />
              <span>{SITE_CONFIG.teamSize}</span>
            </div>

            <div className="bg-signal-orange text-ink border border-ink px-3 py-1.5 rounded-sm flex items-center gap-1.5 font-black shadow-physical-sm">
              <Trophy className="w-4 h-4 text-ink" />
              <span>{SITE_CONFIG.prizePool} PRIZE POOL</span>
            </div>
          </div>

          {/* Real-time Timezone-Aware Event Countdown Timer */}
          <EventCountdown />

          {/* Primary and Secondary CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 max-w-md pt-4">
            <Button
              variant="primary"
              size="lg"
              onClick={onRegisterClick}
              icon={<ArrowRight className="w-5 h-5" />}
            >
              REGISTER FOR HACKMATRIX →
            </Button>

            <a href="#domains" className="inline-flex items-center justify-center px-4 py-3 text-xs font-mono font-bold uppercase text-ink hover:text-signal-orange underline transition-colors">
              EXPLORE DOMAINS ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
