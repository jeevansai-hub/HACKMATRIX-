import React, { useState } from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Card } from '../../components/ui/Card';
import { Modal } from '../../components/ui/Modal';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { DOMAINS } from '../../config/site';
import { DomainTrack } from '../../types/landing';
import { BrainCircuit, CloudLightning, ShieldCheck, Bot, Cpu, ArrowRight, Lightbulb } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  BrainCircuit: <BrainCircuit className="w-8 h-8 text-blue-400" />,
  CloudLightning: <CloudLightning className="w-8 h-8 text-cyan-400" />,
  ShieldCheck: <ShieldCheck className="w-8 h-8 text-purple-400" />,
  Bot: <Bot className="w-8 h-8 text-emerald-400" />,
  Cpu: <Cpu className="w-8 h-8 text-amber-400" />,
};

interface DomainsSectionProps {
  onRegisterClick: () => void;
}

export const DomainsSection: React.FC<DomainsSectionProps> = ({ onRegisterClick }) => {
  const [selectedDomain, setSelectedDomain] = useState<DomainTrack | null>(null);

  return (
    <section id="domains" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="HACKATHON DOMAINS"
          title="Choose Your Challenge Track"
          subtitle="Explore the 5 official technology domains of HackMatrix 1.0. Select a domain that matches your passion and technical vision."
          badgeVariant="cyan"
        />

        {/* 5 Domain Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DOMAINS.map((domain) => (
            <Card
              key={domain.id}
              hoverEffect={true}
              onClick={() => setSelectedDomain(domain)}
              className="p-8 flex flex-col justify-between border-white/10 hover:border-brand-cyan/40 group relative overflow-hidden"
            >
              {/* Background Ambient Glow */}
              <div
                className="absolute -right-16 -top-16 w-36 h-36 rounded-full blur-2xl pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity"
                style={{ backgroundColor: domain.accentColor }}
              />

              <div>
                {/* Header Icon & ID */}
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                    {iconMap[domain.iconName]}
                  </div>
                  <span className="font-mono text-xs font-bold text-gray-500 uppercase tracking-widest">
                    TRACK #{domain.id.toUpperCase()}
                  </span>
                </div>

                {/* Domain Title */}
                <h3 className="text-2xl font-display font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                  {domain.title}
                </h3>

                {/* Short Description */}
                <p className="text-sm font-sans text-gray-400 leading-relaxed mb-6">
                  {domain.shortDesc}
                </p>
              </div>

              {/* Footer CTA */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between font-mono">
                <span className="text-xs text-cyan-400 font-semibold group-hover:underline">
                  View Sample Ideas
                </span>
                <ArrowRight className="w-4 h-4 text-cyan-400 group-hover:translate-x-1 transition-transform" />
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Domain Detail Modal */}
      {selectedDomain && (
        <Modal
          isOpen={!!selectedDomain}
          onClose={() => setSelectedDomain(null)}
          title={selectedDomain.title}
          subtitle={`Hackathon Domain Track details for ${selectedDomain.title}`}
          maxWidth="lg"
        >
          <div className="space-y-6">
            <p className="text-gray-300 font-sans text-sm leading-relaxed">
              {selectedDomain.fullDesc}
            </p>

            <div>
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb className="w-4 h-4 text-amber-400" />
                <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                  Sample Challenge & Idea Inspirations:
                </h4>
              </div>

              <div className="space-y-2">
                {selectedDomain.sampleIdeas.map((idea, index) => (
                  <div
                    key={index}
                    className="p-3 rounded-lg bg-white/5 border border-white/10 flex items-start gap-3"
                  >
                    <Badge variant="cyan" className="mt-0.5 flex-shrink-0">
                      #{index + 1}
                    </Badge>
                    <span className="text-xs sm:text-sm font-sans text-gray-200 font-medium">
                      {idea}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex gap-3">
              <Button
                variant="primary"
                fullWidth
                onClick={() => {
                  setSelectedDomain(null);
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
