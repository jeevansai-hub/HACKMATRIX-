import React from 'react';
import { LucideIcon, CalendarDays, Clock3, UsersRound, Ticket, Trophy, MapPin } from 'lucide-react';

interface EventFact {
  index: string;
  label: string;
  value: string;
  subtext: string;
  icon: LucideIcon;
  isHighlight?: boolean;
}

const EVENT_SPECIFICATIONS: EventFact[] = [
  {
    index: '01',
    label: 'EVENT DATES',
    value: '13–14 Aug 2026',
    subtext: 'Thursday & Friday',
    icon: CalendarDays,
  },
  {
    index: '02',
    label: 'DURATION',
    value: '2 Days',
    subtext: 'Non-stop Innovation',
    icon: Clock3,
  },
  {
    index: '03',
    label: 'TEAM SIZE',
    value: '2–4 Members',
    subtext: 'Cross-disciplinary Teams',
    icon: UsersRound,
  },
  {
    index: '04',
    label: 'ENTRY FEE',
    value: '₹400',
    subtext: 'Per Registered Team',
    icon: Ticket,
  },
  {
    index: '05',
    label: 'PRIZE POOL',
    value: '₹10,000+',
    subtext: 'Cash Prizes & Trophies',
    icon: Trophy,
    isHighlight: true,
  },
  {
    index: '06',
    label: 'VENUE',
    value: 'VIIT Duvvada',
    subtext: 'Aryabhatta Computing Centre',
    icon: MapPin,
  },
];

export const QuickFactsSection: React.FC = () => {
  return (
    <section className="py-16 relative bg-surface-card/40 border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Editorial Header */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
          <div>
            <span className="font-mono text-xs font-bold text-cyan-400 tracking-wider uppercase block mb-1">
              01 / EVENT SPECIFICATION
            </span>
            <h3 className="text-xl sm:text-2xl font-display font-bold text-white uppercase tracking-tight">
              THE ESSENTIALS
            </h3>
          </div>
          <span className="font-mono text-xs text-gray-500 uppercase tracking-widest hidden sm:inline">
            HACKMATRIX 1.0 / SPEC DATA
          </span>
        </div>

        {/* Swiss Architectural Specification System Grid */}
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 border border-white/10 rounded-xl overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-white/10 bg-surface-card/60 backdrop-blur-md">
          {EVENT_SPECIFICATIONS.map((fact) => {
            const Icon = fact.icon;
            return (
              <div
                key={fact.index}
                className="p-6 relative group transition-colors duration-300 hover:bg-white/[0.03] flex flex-col justify-between"
              >
                <dt className="space-y-3">
                  {/* Top Metadata & Icon */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-cyan-400">
                      {fact.index}
                    </span>
                    <Icon className="w-4 h-4 text-gray-400 group-hover:text-cyan-300 transition-colors" aria-hidden="true" />
                  </div>

                  {/* Category Label */}
                  <span className="block font-mono text-[11px] font-semibold text-gray-400 uppercase tracking-widest">
                    {fact.label}
                  </span>
                </dt>

                <dd className="mt-6">
                  {/* Primary Value */}
                  <span
                    className={`block font-display font-bold text-xl sm:text-2xl tracking-tight mb-1 ${
                      fact.isHighlight ? 'text-amber-400' : 'text-white'
                    }`}
                  >
                    {fact.value}
                  </span>

                  {/* Supporting Subtext */}
                  <span className="block font-sans text-xs text-gray-400 leading-relaxed">
                    {fact.subtext}
                  </span>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
};
