import React from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { ORGANIZERS } from '../../config/site';
import { Building2, Cpu, Users, GraduationCap } from 'lucide-react';

const iconMap: Record<number, React.ReactNode> = {
  0: <Building2 className="w-7 h-7 text-ink" />,
  1: <Cpu className="w-7 h-7 text-cobalt" />,
  2: <Users className="w-7 h-7 text-signal-orange" />,
  3: <GraduationCap className="w-7 h-7 text-ink" />,
};

export const OrganizersSection: React.FC = () => {
  return (
    <section className="py-20 bg-stone/40 relative border-b border-stone-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="08 // ORGANIZERS & ASSOCIATIONS"
          title="Institutional Leadership"
          subtitle="Organized by VIIT Department of AI & Data Science in association with Matrix Club and IEEE CIS SBC."
          badgeVariant="orange"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {ORGANIZERS.map((org, index) => (
            <Card
              key={index}
              hoverEffect={true}
              glow={org.isPrimary}
              className="p-8 border-stone-border bg-stone flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-sm bg-bone border border-stone-border">
                    {iconMap[index]}
                  </div>
                  {org.badge && <Badge variant="orange">{org.badge}</Badge>}
                </div>

                <span className="text-[10px] font-mono tracking-widest text-cobalt uppercase font-bold block mb-1">
                  {org.role}
                </span>

                <h3 className="text-xl sm:text-2xl font-display font-extrabold text-ink mb-3 uppercase">
                  {org.name}
                </h3>

                <p className="text-xs sm:text-sm text-graphite leading-relaxed font-sans">
                  {org.desc}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
