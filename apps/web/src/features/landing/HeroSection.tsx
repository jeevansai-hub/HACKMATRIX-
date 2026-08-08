import React from 'react';
import { ArrowRight, ChevronDown, Calendar, MapPin, Trophy, Users, ShieldCheck } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { EventCountdown } from '../../components/ui/EventCountdown';
import { LightRays } from '../../components/canvas/LightRays';
import { SITE_CONFIG } from '../../config/site';

interface HeroSectionProps {
  onRegisterClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onRegisterClick }) => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-8 pb-16 overflow-hidden bg-tech-grid">
      {/* Background WebGL Light Rays Animation */}
      <LightRays
        raysOrigin="top-center"
        raysColor="#38BDF8"
        raysSpeed={1.3}
        lightSpread={0.8}
        rayLength={1.2}
        followMouse={true}
        mouseInfluence={0.4}
        noiseAmount={0.05}
        distortion={0.05}
        pulsating={true}
        fadeDistance={1.3}
      />

      {/* Radial Glow Lighting Overlay */}
      <div className="glow-ambient w-[600px] h-[600px] bg-brand-blue/15 -top-20 left-1/2 -translate-x-1/2 pointer-events-none" />
      <div className="glow-ambient w-[400px] h-[400px] bg-brand-purple/10 top-1/3 -left-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Eyebrow Institutional Attribution */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 mb-6">
          <Badge variant="blue" icon={<ShieldCheck className="w-3.5 h-3.5" />}>
            VIIT NAAC A+ INSTITUTION
          </Badge>
          <span className="text-xs text-gray-400 font-mono hidden sm:inline">•</span>
          <span className="text-xs font-mono text-gray-300">
            {SITE_CONFIG.department}
          </span>
        </div>

        {/* Associations Sub-label */}
        <p className="text-xs sm:text-sm text-cyan-400 font-mono mb-4 tracking-wider uppercase font-medium">
          In Association with Matrix Club & IEEE CIS SBC
        </p>

        {/* Main Heading (Instrument Sans Display Font) */}
        <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-bold tracking-tight leading-none uppercase mb-4">
          <span className="text-white">HACK</span>
          <span className="text-gradient">MATRIX</span>
          <span className="text-brand-magenta font-mono text-3xl sm:text-5xl lg:text-6xl ml-2 sm:ml-4 align-top">
            1.0
          </span>
        </h1>

        {/* Tagline (Instrument Sans Display Font) */}
        <p className="text-2xl sm:text-3xl md:text-4xl font-display font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 uppercase mb-6">
          BUILD TODAY. SECURE TOMORROW.
        </p>

        {/* Subtitle / Subtext (Inter Body Font) */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-gray-300 mb-8 leading-relaxed font-sans font-normal">
          A 2-day national hackathon bringing together visionary coders, designers, and innovators to solve critical real-world challenges across AI, Cloud, Cybersecurity, and Robotics.
        </p>

        {/* Quick Event Snapshot Badges (IBM Plex Mono) */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-6 max-w-3xl mx-auto font-mono text-xs sm:text-sm">
          <div className="glass-panel px-4 py-2 rounded-xl flex items-center gap-2 border border-white/10">
            <Calendar className="w-4 h-4 text-cyan-400" />
            <span className="font-semibold text-gray-200">{SITE_CONFIG.dates}</span>
          </div>

          <div className="glass-panel px-4 py-2 rounded-xl flex items-center gap-2 border border-white/10">
            <MapPin className="w-4 h-4 text-purple-400" />
            <span className="font-semibold text-gray-200">{SITE_CONFIG.venue}</span>
          </div>

          <div className="glass-panel px-4 py-2 rounded-xl flex items-center gap-2 border border-white/10">
            <Users className="w-4 h-4 text-emerald-400" />
            <span className="font-semibold text-gray-200">{SITE_CONFIG.teamSize}</span>
          </div>

          <div className="glass-panel px-4 py-2 rounded-xl flex items-center gap-2 border border-amber-400/30 bg-amber-500/10">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span className="font-bold text-amber-300">{SITE_CONFIG.prizePool} PRIZE POOL</span>
          </div>
        </div>

        {/* Real-time Timezone-Aware Event Countdown Timer */}
        <EventCountdown />

        {/* Primary and Secondary CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-12">
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={onRegisterClick}
            icon={<ArrowRight className="w-5 h-5" />}
          >
            REGISTER NOW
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
      </div>
    </section>
  );
};
