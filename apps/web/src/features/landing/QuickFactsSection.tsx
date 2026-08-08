import React from 'react';
import { Calendar, Clock, Users, Ticket, Trophy, MapPin } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { QUICK_FACTS } from '../../config/site';

const iconMap: Record<string, React.ReactNode> = {
  Calendar: <Calendar className="w-6 h-6 text-brand-cyan" />,
  Clock: <Clock className="w-6 h-6 text-brand-purple" />,
  Users: <Users className="w-6 h-6 text-emerald-400" />,
  Ticket: <Ticket className="w-6 h-6 text-pink-400" />,
  Trophy: <Trophy className="w-6 h-6 text-amber-400" />,
  MapPin: <MapPin className="w-6 h-6 text-blue-400" />,
};

export const QuickFactsSection: React.FC = () => {
  return (
    <section className="py-12 bg-surface/50 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {QUICK_FACTS.map((fact, index) => (
            <Card
              key={index}
              hoverEffect={true}
              className="p-5 text-center flex flex-col items-center justify-center border-white/10 hover:border-brand-blue/40"
            >
              <div className="p-2.5 rounded-xl bg-white/5 mb-3">
                {iconMap[fact.icon]}
              </div>
              <span className="text-[10px] font-mono tracking-widest text-gray-400 uppercase mb-1">
                {fact.label}
              </span>
              <span className="text-base sm:text-lg font-bold text-white tracking-tight">
                {fact.value}
              </span>
              <span className="text-xs text-gray-400 mt-1">
                {fact.subtext}
              </span>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
