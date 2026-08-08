import React from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { ORGANIZERS } from '../../config/site';
import { Building2, Cpu, Users, GraduationCap } from 'lucide-react';

const iconMap: Record<number, React.ReactNode> = {
  0: <Building2 className="w-8 h-8 text-blue-400" />,
  1: <Cpu className="w-8 h-8 text-purple-400" />,
  2: <Users className="w-8 h-8 text-cyan-400" />,
  3: <GraduationCap className="w-8 h-8 text-emerald-400" />,
};

export const OrganizersSection: React.FC = () => {
  return (
    <section className="py-20 bg-surface/30 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="ORGANIZERS & ASSOCIATIONS"
          title="Institutional Leadership"
          subtitle="Organized by VIIT Department of AI & Data Science in association with Matrix Club and IEEE CIS SBC."
          badgeVariant="blue"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {ORGANIZERS.map((org, index) => (
            <Card
              key={index}
              hoverEffect={true}
              glow={org.isPrimary}
              className="p-8 border-white/10 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-2xl bg-white/5">
                    {iconMap[index]}
                  </div>
                  {org.badge && <Badge variant="gold">{org.badge}</Badge>}
                </div>

                <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase font-bold block mb-1">
                  {org.role}
                </span>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                  {org.name}
                </h3>

                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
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
