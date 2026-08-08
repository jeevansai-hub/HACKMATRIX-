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
  BrainCircuit: <BrainCircuit className="w-7 h-7 text-ink" />,
  CloudLightning: <CloudLightning className="w-7 h-7 text-cobalt" />,
  ShieldCheck: <ShieldCheck className="w-7 h-7 text-signal-orange" />,
  Bot: <Bot className="w-7 h-7 text-ink" />,
  Cpu: <Cpu className="w-7 h-7 text-signal-orange" />,
};

interface DomainsSectionProps {
  onRegisterClick: () => void;
}

export const DomainsSection: React.FC<DomainsSectionProps> = ({ onRegisterClick }) => {
  const [selectedDomain, setSelectedDomain] = useState<DomainTrack | null>(null);

  return (
    <section id="domains" className="py-20 sm:py-28 relative bg-stone/40 border-b border-stone-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="03 // HACKATHON DOMAINS"
          title="Choose Your Challenge Track"
          subtitle="Explore the 5 official technology domains of HackMatrix 1.0. Select a domain that matches your passion and technical vision."
          badgeVariant="orange"
        />

        {/* 5 Domain Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DOMAINS.map((domain) => (
            <Card
              key={domain.id}
              hoverEffect={true}
              onClick={() => setSelectedDomain(domain)}
              className="p-8 flex flex-col justify-between border-stone-border bg-stone group"
            >
              <div>
                {/* Header Icon & ID Tag */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-stone-border">
                  <div className="p-3 rounded-sm bg-bone border border-stone-border group-hover:bg-signal-orange group-hover:text-ink transition-colors">
                    {iconMap[domain.iconName]}
                  </div>
                  <span className="font-mono text-xs font-bold text-graphite uppercase tracking-wider">
                    TRACK #{domain.id.toUpperCase()}
                  </span>
                </div>

                {/* Domain Title */}
                <h3 className="text-2xl font-display font-extrabold text-ink mb-3 group-hover:text-signal-orange transition-colors uppercase">
                  {domain.title}
                </h3>

                {/* Short Description */}
                <p className="text-sm text-graphite leading-relaxed mb-6 font-sans">
                  {domain.shortDesc}
                </p>
              </div>

              {/* Footer CTA */}
              <div className="pt-4 border-t border-stone-border flex items-center justify-between">
                <span className="text-xs font-mono text-ink font-bold group-hover:text-signal-orange transition-colors">
                  VIEW SAMPLE IDEAS
                </span>
                <ArrowRight className="w-4 h-4 text-ink group-hover:text-signal-orange group-hover:translate-x-1 transition-all" />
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
            <p className="text-ink text-sm leading-relaxed font-sans">
              {selectedDomain.fullDesc}
            </p>

            <div>
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb className="w-4 h-4 text-signal-orange" />
                <h4 className="text-xs font-mono font-bold text-ink uppercase tracking-wider">
                  SAMPLE CHALLENGE & IDEA INSPIRATIONS:
                </h4>
              </div>

              <div className="space-y-2">
                {selectedDomain.sampleIdeas.map((idea, index) => (
                  <div
                    key={index}
                    className="p-3 rounded-sm bg-stone border border-stone-border flex items-start gap-3"
                  >
                    <Badge variant="orange" className="mt-0.5 flex-shrink-0">
                      #{index + 1}
                    </Badge>
                    <span className="text-xs sm:text-sm text-ink font-mono font-medium">
                      {idea}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-stone-border flex gap-3">
              <Button
                variant="primary"
                fullWidth
                onClick={() => {
                  setSelectedDomain(null);
                  onRegisterClick();
                }}
              >
                REGISTER FOR THIS TRACK →
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
};
