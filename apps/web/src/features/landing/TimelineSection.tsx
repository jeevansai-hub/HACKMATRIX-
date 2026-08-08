import React, { useState } from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { TIMELINE_SCHEDULE } from '../../config/site';
import { Clock, Calendar } from 'lucide-react';

export const TimelineSection: React.FC = () => {
  const [activeDayIndex, setActiveDayIndex] = useState(0);
  const currentDay = TIMELINE_SCHEDULE[activeDayIndex];

  return (
    <section id="timeline" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="EVENT TIMELINE"
          title="2-Day Hackathon Schedule"
          subtitle="Plan your hackathon experience across 13th and 14th August 2026."
          badgeVariant="purple"
        />

        {/* Day Switcher Tabs */}
        <div className="flex justify-center gap-4 mb-12">
          {TIMELINE_SCHEDULE.map((dayData, index) => {
            const isActive = activeDayIndex === index;
            return (
              <button
                key={index}
                onClick={() => setActiveDayIndex(index)}
                className={`px-6 py-3 rounded-xl font-mono text-sm sm:text-base font-bold transition-all duration-300 flex items-center gap-2 border ${
                  isActive
                    ? 'bg-brand-gradient text-white border-white/20 shadow-lg shadow-brand-blue/25 scale-105'
                    : 'glass-panel text-gray-400 border-white/10 hover:text-white hover:border-white/20'
                }`}
              >
                <Calendar className="w-4 h-4" />
                <span>{dayData.day} ({dayData.date})</span>
              </button>
            );
          })}
        </div>

        {/* Active Schedule Overview Banner */}
        <div className="max-w-4xl mx-auto mb-10 text-center">
          <h3 className="text-xl sm:text-2xl font-bold text-cyan-300 font-mono">
            {currentDay.title}
          </h3>
        </div>

        {/* Timeline Items List */}
        <div className="max-w-4xl mx-auto space-y-6">
          {currentDay.items.map((item, idx) => (
            <Card
              key={idx}
              hoverEffect={true}
              className="p-6 border-white/10 hover:border-brand-purple/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3 min-w-[220px]">
                <Clock className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                <span className="font-mono text-sm sm:text-base font-bold text-white">
                  {item.time}
                </span>
              </div>

              <div className="flex-1">
                <h4 className="text-lg font-bold text-white mb-1">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div>
                <Badge
                  variant={
                    item.category === 'hacking'
                      ? 'blue'
                      : item.category === 'judging'
                      ? 'gold'
                      : item.category === 'submission'
                      ? 'red'
                      : 'purple'
                  }
                >
                  {item.category}
                </Badge>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
