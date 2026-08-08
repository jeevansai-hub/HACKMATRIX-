import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { HACKMATRIX_SCHEDULE, ScheduleEvent, ScheduleCategory } from '../../data/schedule';
import {
  QrCode,
  Mic2,
  Code2,
  Coffee,
  Users,
  BadgeCheck,
  Terminal,
  Lightbulb,
  Upload,
  Presentation,
  Target,
  Trophy,
  Calendar,
  Clock,
  Radio,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  QrCode: <QrCode className="w-5 h-5" />,
  Mic2: <Mic2 className="w-5 h-5" />,
  Code2: <Code2 className="w-5 h-5" />,
  Coffee: <Coffee className="w-5 h-5" />,
  Users: <Users className="w-5 h-5" />,
  BadgeCheck: <BadgeCheck className="w-5 h-5" />,
  Terminal: <Terminal className="w-5 h-5" />,
  Lightbulb: <Lightbulb className="w-5 h-5" />,
  Upload: <Upload className="w-5 h-5" />,
  Presentation: <Presentation className="w-5 h-5" />,
  Target: <Target className="w-5 h-5" />,
  Trophy: <Trophy className="w-5 h-5" />,
};

const categoryStyleMap: Record<
  ScheduleCategory,
  { bg: string; text: string; border: string }
> = {
  registration: { bg: 'bg-stone', text: 'text-ink', border: 'border-stone-border' },
  checkin: { bg: 'bg-stone', text: 'text-ink', border: 'border-stone-border' },
  opening: { bg: 'bg-cobalt/10', text: 'text-cobalt', border: 'border-cobalt/30' },
  hacking: { bg: 'bg-ink text-bone', text: 'text-bone', border: 'border-ink' },
  break: { bg: 'bg-stone', text: 'text-graphite', border: 'border-stone-border' },
  mentorship: { bg: 'bg-signal-orange/10', text: 'text-signal-orange', border: 'border-signal-orange/30' },
  submission: { bg: 'bg-cobalt/10', text: 'text-cobalt', border: 'border-cobalt/30' },
  presentation: { bg: 'bg-signal-orange/10', text: 'text-signal-orange', border: 'border-signal-orange/30' },
  judging: { bg: 'bg-ink text-bone', text: 'text-bone', border: 'border-ink' },
  closing: { bg: 'bg-signal-orange text-ink', text: 'text-ink', border: 'border-ink' },
};

export const TimelineSection: React.FC = () => {
  const [activeDayIndex, setActiveDayIndex] = useState(0);
  const [nowMs, setNowMs] = useState(new Date().getTime());

  useEffect(() => {
    const timer = setInterval(() => setNowMs(new Date().getTime()), 1000);
    return () => clearInterval(timer);
  }, []);

  const activeDay = HACKMATRIX_SCHEDULE[activeDayIndex];

  const getEventStatus = (event: ScheduleEvent) => {
    const start = new Date(event.startIso).getTime();
    const end = new Date(event.endIso).getTime();

    if (nowMs >= start && nowMs < end) return 'LIVE';
    if (nowMs >= end) return 'COMPLETED';
    return 'UPCOMING';
  };

  return (
    <section id="timeline" className="py-20 sm:py-28 relative bg-stone/40 border-b border-stone-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          eyebrow="05 // THE HACKMATRIX JOURNEY"
          title="Two Days. One Mission."
          subtitle="From the first check-in to the final presentation, experience two days of building, collaboration, mentorship and competition at HackMatrix 1.0."
          badgeVariant="orange"
        />

        {/* Sub-info metadata */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-ink mb-12">
          <span className="px-3 py-1 bg-stone rounded-sm border border-stone-border flex items-center gap-1.5 font-bold">
            <Calendar className="w-3.5 h-3.5 text-signal-orange" />
            13–14 AUGUST 2026
          </span>
          <span className="px-3 py-1 bg-stone rounded-sm border border-stone-border flex items-center gap-1.5 font-bold">
            <Clock className="w-3.5 h-3.5 text-cobalt" />
            08:30 AM ONWARDS
          </span>
        </div>

        {/* Day Selector Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-16">
          {HACKMATRIX_SCHEDULE.map((dayData, index) => {
            const isActive = activeDayIndex === index;
            return (
              <button
                key={dayData.dayNumber}
                onClick={() => setActiveDayIndex(index)}
                className={`p-5 rounded-sm text-left transition-all duration-200 relative overflow-hidden border ${
                  isActive
                    ? 'bg-ink text-bone border-ink shadow-physical scale-[1.02]'
                    : 'bg-stone border-stone-border text-graphite hover:text-ink hover:bg-bone'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-3xl font-mono font-black ${isActive ? 'text-signal-orange' : 'text-ink'}`}>
                    {dayData.dayNumber}
                  </span>
                  {isActive && (
                    <Badge variant="orange" icon={<Sparkles className="w-3 h-3" />}>
                      ACTIVE PROGRAM
                    </Badge>
                  )}
                </div>

                <h3 className="text-lg font-display font-extrabold tracking-wide uppercase">
                  {dayData.dayTitle}
                </h3>
                <span className="text-xs font-mono opacity-70 block mt-0.5">
                  {dayData.dateStr}
                </span>

                {!dayData.isConfirmed && (
                  <span className="inline-block mt-2 text-[10px] font-mono text-signal-orange bg-signal-orange/10 px-2 py-0.5 rounded-none border border-signal-orange/30">
                    Proposed Program
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Animated Day Schedule Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeDay.dayNumber}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="relative"
          >
            {/* Day Title Header */}
            <div className="text-center mb-12">
              <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-ink uppercase tracking-tight">
                {activeDay.fullDate}
              </h3>
              <p className="text-xs font-mono text-graphite uppercase mt-1">
                Official Hackathon Operations • VIIT Duvvada
              </p>
            </div>

            {/* Timeline Program Container */}
            <div className="relative max-w-4xl mx-auto">
              {/* Central Vertical Line (Desktop) */}
              <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-stone-border hidden sm:block" />

              {/* Single Line (Mobile) */}
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-stone-border sm:hidden" />

              {/* Event Cards List */}
              <div className="space-y-8 relative">
                {activeDay.events.map((event, idx) => {
                  const isEven = idx % 2 === 0;
                  const status = getEventStatus(event);
                  const catStyle = categoryStyleMap[event.category];

                  return (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: idx * 0.05 }}
                      className={`relative flex flex-col sm:flex-row items-start ${
                        isEven ? 'sm:flex-row-reverse' : ''
                      }`}
                    >
                      {/* Architectural Node Marker */}
                      <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 top-6 z-20 flex items-center justify-center">
                        <div
                          className={`w-7 h-7 rounded-sm border-2 bg-bone flex items-center justify-center transition-transform ${
                            status === 'LIVE'
                              ? 'border-signal-orange bg-signal-orange text-ink shadow-physical-orange scale-110'
                              : status === 'COMPLETED'
                              ? 'border-ink bg-ink text-bone'
                              : 'border-stone-border text-graphite'
                          }`}
                        >
                          <div
                            className={`w-2 h-2 rounded-none ${
                              status === 'LIVE'
                                ? 'bg-ink'
                                : status === 'COMPLETED'
                                ? 'bg-bone'
                                : 'bg-stone-border'
                            }`}
                          />
                        </div>
                      </div>

                      {/* Card Wrapper (Alternating Desktop Width) */}
                      <div className="w-full sm:w-1/2 pl-12 sm:pl-0 sm:px-8">
                        <Card
                          hoverEffect={true}
                          glow={status === 'LIVE'}
                          className={`p-6 border-stone-border ${
                            status === 'LIVE' ? 'border-signal-orange border-2' : ''
                          }`}
                        >
                          {/* Event Header */}
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2 border-b border-stone-border">
                            <div className="flex items-center gap-2">
                              <span className={`p-1.5 rounded-sm ${catStyle.bg} ${catStyle.text}`}>
                                {iconMap[event.icon]}
                              </span>
                              <span
                                className={`text-[10px] font-mono font-bold tracking-wider uppercase px-2 py-0.5 rounded-none border ${catStyle.bg} ${catStyle.text} ${catStyle.border}`}
                              >
                                {event.categoryLabel}
                              </span>
                            </div>

                            {/* Status Badge */}
                            {status === 'LIVE' ? (
                              <Badge variant="orange" icon={<Radio className="w-3 h-3 text-signal-orange" />}>
                                LIVE NOW
                              </Badge>
                            ) : status === 'COMPLETED' ? (
                              <Badge variant="purple" icon={<CheckCircle2 className="w-3 h-3 text-bone" />}>
                                COMPLETED
                              </Badge>
                            ) : (
                              <span className="text-[10px] font-mono text-graphite uppercase font-bold">
                                UPCOMING
                              </span>
                            )}
                          </div>

                          {/* Time */}
                          <div className="flex items-center gap-1.5 text-xs font-mono text-signal-orange font-bold mb-2">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{event.time}</span>
                          </div>

                          {/* Event Title */}
                          <h4 className="text-lg font-display font-extrabold text-ink mb-2 uppercase">
                            {event.title}
                          </h4>

                          {/* Description */}
                          <p className="text-xs sm:text-sm text-graphite leading-relaxed font-sans">
                            {event.desc}
                          </p>
                        </Card>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Day 1 Completion Transition Banner */}
            {activeDay.dayNumber === '01' && (
              <div className="mt-16 max-w-2xl mx-auto p-8 rounded-sm bg-stone border-2 border-ink shadow-physical text-center">
                <Badge variant="purple" className="mb-3">
                  DAY 01 COMPLETE
                </Badge>
                <h4 className="text-2xl font-display font-black text-ink uppercase tracking-tight mb-2">
                  THE BUILD HAS BEGUN.
                </h4>
                <p className="text-sm text-graphite mb-6 font-mono">
                  Tomorrow: <span className="text-ink font-bold">REFINE</span> → <span className="text-signal-orange font-bold">SUBMIT</span> → <span className="text-cobalt font-bold">PRESENT</span> → <span className="text-ink font-bold">COMPETE</span>
                </p>
                <button
                  onClick={() => setActiveDayIndex(1)}
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold text-signal-orange hover:underline uppercase"
                >
                  <span>VIEW DAY 02 SCHEDULE</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
