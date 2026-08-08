import React, { useState } from 'react';
import { Modal } from '../../components/ui/Modal';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { DOMAINS } from '../../config/site';
import { DomainTrack } from '../../types/landing';
import {
  BrainCircuit,
  CloudCog,
  ShieldCheck,
  Bot,
  Cpu,
  ArrowRight,
  ArrowUpRight,
  Lightbulb,
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  BrainCircuit: <BrainCircuit className="w-6 h-6 text-amber-400" aria-hidden="true" />,
  CloudLightning: <CloudCog className="w-6 h-6 text-amber-400" aria-hidden="true" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6 text-amber-400" aria-hidden="true" />,
  Bot: <Bot className="w-6 h-6 text-amber-400" aria-hidden="true" />,
  Cpu: <Cpu className="w-6 h-6 text-amber-400" aria-hidden="true" />,
};

interface DomainsSectionProps {
  onRegisterClick: () => void;
}

export const DomainsSection: React.FC<DomainsSectionProps> = ({ onRegisterClick }) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [selectedModalDomain, setSelectedModalDomain] = useState<DomainTrack | null>(null);

  const activeDomain = DOMAINS[activeIndex];

  return (
    <section id="domains" className="py-20 sm:py-28 relative bg-surface/30 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-8">
          <span className="font-mono text-xs font-bold text-cyan-400 tracking-wider uppercase">
            03 / CHALLENGE TRACKS
          </span>
          <span className="font-mono text-xs text-gray-500 uppercase tracking-widest hidden sm:inline">
            HACKMATRIX 1.0 / DOMAINS
          </span>
        </div>

        <h2 className="text-4xl sm:text-6xl md:text-7xl font-display font-bold text-white uppercase tracking-tight mb-4">
          CHOOSE YOUR CHALLENGE.
        </h2>
        <p className="text-base sm:text-lg font-sans text-gray-400 max-w-2xl mb-12">
          Explore the official technology domains of HackMatrix 1.0 and choose the track where your idea can make an impact.
        </p>

        {/* 12-Column Desktop Architectural Track Selector — Equal Height Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Track Navigation List (Equal Height) */}
          <div className="lg:col-span-5 h-full flex flex-col justify-between border border-white/10 divide-y divide-white/10 bg-surface-card/60 rounded-xl overflow-hidden">
            {DOMAINS.map((domain, idx) => {
              const isActive = activeIndex === idx;
              return (
                <div key={domain.id} className="w-full flex-1 flex flex-col justify-center">
                  <button
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full h-full py-6 px-6 text-left flex items-center justify-between transition-all duration-200 group ${
                      isActive
                        ? 'bg-white/[0.05] border-l-4 border-amber-400 pl-5'
                        : 'hover:bg-white/[0.02]'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`font-mono text-xs font-bold ${
                          isActive ? 'text-amber-400' : 'text-gray-500'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        className={`font-display font-bold text-base sm:text-lg uppercase tracking-tight ${
                          isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'
                        }`}
                      >
                        {domain.title}
                      </span>
                    </div>

                    <ArrowRight
                      className={`w-4 h-4 transition-transform ${
                        isActive
                          ? 'text-amber-400 translate-x-1'
                          : 'text-gray-600 group-hover:text-gray-400'
                      }`}
                    />
                  </button>

                  {/* Mobile Accordion Inline Expansion */}
                  {isActive && (
                    <div className="lg:hidden p-5 bg-white/[0.02] border-t border-white/5 space-y-4 font-sans">
                      <p className="text-xs text-gray-300 leading-relaxed">
                        {domain.fullDesc || domain.shortDesc}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 pt-2 font-mono">
                        <button
                          onClick={() => setSelectedModalDomain(domain)}
                          className="text-xs font-bold text-amber-400 hover:text-white inline-flex items-center gap-1.5 underline"
                        >
                          <span>EXPLORE SAMPLE IDEAS</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Desktop Active Track Presentation Panel (Equal Height) */}
          <div className="hidden lg:flex lg:col-span-7 h-full">
            <div className="glass-panel p-10 rounded-xl border border-white/10 relative overflow-hidden flex flex-col justify-between w-full h-full bg-gradient-to-b from-surface-card to-surface/90 min-h-[460px]">
              {/* Background Large Track Number Code */}
              <span className="absolute top-4 right-6 font-mono text-8xl font-black text-white/[0.04] select-none pointer-events-none">
                TRACK_0{activeIndex + 1}
              </span>

              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded border border-amber-500/30">
                    TRACK 0{activeIndex + 1} SPECIFICATION
                  </span>
                  <div className="p-2 rounded-lg bg-white/5">
                    {iconMap[activeDomain.iconName]}
                  </div>
                </div>

                <h3 className="text-4xl sm:text-5xl font-display font-bold text-white uppercase tracking-tight">
                  {activeDomain.title}
                </h3>

                <p className="text-base sm:text-lg font-sans text-gray-300 leading-relaxed max-w-xl">
                  {activeDomain.fullDesc || activeDomain.shortDesc}
                </p>
              </div>

              {/* Active Panel Actions */}
              <div className="pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 relative z-10 font-mono mt-8">
                <button
                  onClick={() => setSelectedModalDomain(activeDomain)}
                  className="inline-flex items-center gap-2 text-sm font-bold text-amber-400 hover:text-white transition-colors underline underline-offset-4"
                >
                  <span>EXPLORE SAMPLE IDEAS</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <Button
                  variant="primary"
                  size="md"
                  onClick={onRegisterClick}
                  icon={<ArrowRight className="w-4 h-4" />}
                >
                  REGISTER FOR THIS TRACK
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Domain Sample Ideas Modal */}
      {selectedModalDomain && (
        <Modal
          isOpen={!!selectedModalDomain}
          onClose={() => setSelectedModalDomain(null)}
          title={selectedModalDomain.title}
          subtitle={`Hackathon Domain Track details for ${selectedModalDomain.title}`}
          maxWidth="lg"
        >
          <div className="space-y-6">
            <p className="text-gray-300 font-sans text-sm leading-relaxed">
              {selectedModalDomain.fullDesc}
            </p>

            <div>
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb className="w-4 h-4 text-amber-400" />
                <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                  Sample Challenge & Idea Inspirations:
                </h4>
              </div>

              <div className="space-y-2">
                {selectedModalDomain.sampleIdeas.map((idea, index) => (
                  <div
                    key={index}
                    className="p-3 rounded-lg bg-white/5 border border-white/10 flex items-start gap-3"
                  >
                    <Badge variant="gold" className="mt-0.5 flex-shrink-0">
                      #{index + 1}
                    </Badge>
                    <span className="text-xs sm:text-sm font-sans text-gray-200 font-medium">
                      {idea}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex gap-3 font-mono">
              <Button
                variant="primary"
                fullWidth
                onClick={() => {
                  setSelectedModalDomain(null);
                  onRegisterClick();
                }}
              >
                REGISTER FOR THIS TRACK
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
};
