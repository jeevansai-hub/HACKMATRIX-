import React from 'react';
import { Calendar, Clock, Users, Ticket, Trophy, MapPin } from 'lucide-react';
import { QUICK_FACTS } from '../../config/site';

const iconMap: Record<string, React.ReactNode> = {
  Calendar: <Calendar className="w-5 h-5 text-signal-orange" />,
  Clock: <Clock className="w-5 h-5 text-cobalt" />,
  Users: <Users className="w-5 h-5 text-ink" />,
  Ticket: <Ticket className="w-5 h-5 text-signal-orange" />,
  Trophy: <Trophy className="w-5 h-5 text-signal-orange" />,
  MapPin: <MapPin className="w-5 h-5 text-cobalt" />,
};

export const QuickFactsSection: React.FC = () => {
  return (
    <section className="py-12 bg-stone border-b border-stone-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {QUICK_FACTS.map((fact, index) => (
            <div
              key={index}
              className="editorial-card editorial-card-hover p-4 text-left flex flex-col justify-between border-stone-border"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono tracking-widest text-graphite uppercase font-bold">
                  0{index + 1} // SPEC
                </span>
                {iconMap[fact.icon]}
              </div>

              <div>
                <span className="block text-[11px] font-mono tracking-wider text-graphite uppercase font-semibold">
                  {fact.label}
                </span>
                <span className="text-base sm:text-lg font-mono font-bold text-ink tracking-tight block mt-0.5">
                  {fact.value}
                </span>
                <span className="text-[11px] text-graphite font-sans block mt-1">
                  {fact.subtext}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
