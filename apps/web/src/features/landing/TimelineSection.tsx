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
  registration: { bg: 'bg-blue-500/15', text: 'text-cyan-300', border: 'border-blue-500/30' },
  checkin: { bg: 'bg-blue-500/15', text: 'text-cyan-300', border: 'border-blue-500/30' },
  opening: { bg: 'bg-cyan-500/15', text: 'text-cyan-300', border: 'border-cyan-500/30' },
  hacking: { bg: 'bg-purple-500/15', text: 'text-purple-300', border: 'border-purple-500/30' },
  break: { bg: 'bg-slate-500/15', text: 'text-slate-300', border: 'border-slate-500/30' },
  mentorship: { bg: 'bg-pink-500/15', text: 'text-pink-300', border: 'border-pink-500/30' },
  submission: { bg: 'bg-blue-500/15', text: 'text-cyan-300', border: 'border-blue-500/30' },
  presentation: { bg: 'bg-amber-500/15', text: 'text-amber-300', border: 'border-amber-500/30' },
  judging: { bg: 'bg-amber-500/15', text: 'text-amber-300', border: 'border-amber-500/30' },
  closing: { bg: 'bg-amber-500/15', text: 'text-amber-300', border: 'border-amber-500/30' },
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
    <section id="timeline" className="py-20 sm:py-28 relative overflow-hidden bg-tech-grid">
      {/* Subtle Background Glow */}
      <div className="glow-ambient w-[500px] h-[500px] bg-brand-purple/10 top-1/3 left-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          eyebrow="THE HACKMATRIX JOURNEY"
          title="Two Days. One Mission."
          subtitle="From the first check-in to the final presentation, experience two days of building, collaboration, mentorship and competition at HackMatrix 1.0."
          badgeVariant="purple"
        />

        {/* Sub-info banner */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-cyan-400 mb-12">
          <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            13–14 AUGUST 2026
          </span>
          <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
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
                className={`p-5 rounded-2xl text-left transition-all duration-300 relative overflow-hidden border ${
                  isActive
                    ? 'bg-gradient-to-r from-brand-blue/20 via-brand-purple/20 to-brand-magenta/20 border-brand-cyan/50 shadow-xl shadow-brand-blue/20 scale-[1.02]'
                    : 'glass-panel border-white/10 hover:border-white/20 text-gray-400 hover:text-white'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-3xl font-mono font-black text-cyan-400">
                    {dayData.dayNumber}
                  </span>
                  {isActive && (
                    <Badge variant="cyan" icon={<Sparkles className="w-3 h-3" />}>
                      ACTIVE DAY
                    </Badge>
                  )}
                </div>

                <h3 className="text-lg font-extrabold text-white tracking-wide uppercase">
                  {dayData.dayTitle}
                </h3>
                <span className="text-xs font-mono text-gray-400 block mt-0.5">
                  {dayData.dateStr}
                </span>

                {!dayData.isConfirmed && (
                  <span className="inline-block mt-2 text-[10px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
                    Proposed Schedule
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
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="relative"
          >
            {/* Day Title Header */}
            <div className="text-center mb-12">
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {activeDay.fullDate}
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 font-mono mt-1">
                Official Hackathon Operations • VIIT Duvvada
              </p>
            </div>

            {/* Timeline Container */}
            <div className="relative max-w-4xl mx-auto">
              {/* Central Vertical Gradient Line (Desktop) */}
              <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-gradient-to-b from-brand-blue via-brand-purple to-brand-magenta opacity-60 hidden sm:block" />

              {/* Single Line (Mobile) */}
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-blue to-brand-magenta opacity-60 sm:hidden" />

              {/* Event Cards List */}
              <div className="space-y-8 relative">
                {activeDay.events.map((event, idx) => {
                  const isEven = idx % 2 === 0;
                  const status = getEventStatus(event);
                  const catStyle = categoryStyleMap[event.category];

                  return (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.08 }}
                      className={`relative flex flex-col sm:flex-row items-start ${
                        isEven ? 'sm:flex-row-reverse' : ''
                      }`}
                    >
                      {/* Timeline Node Marker */}
                      <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 top-6 z-20 flex items-center justify-center">
                        <div
                          className={`w-8 h-8 rounded-full border-2 bg-background flex items-center justify-center shadow-lg transition-transform ${
                            status === 'LIVE'
                              ? 'border-emerald-400 shadow-emerald-500/50 scale-125 animate-pulse'
                              : status === 'COMPLETED'
                              ? 'border-cyan-400 shadow-cyan-500/30'
                              : 'border-brand-purple/60'
                          }`}
                        >
                          <div
                            className={`w-2.5 h-2.5 rounded-full ${
                              status === 'LIVE'
                                ? 'bg-emerald-400'
                                : status === 'COMPLETED'
                                ? 'bg-cyan-400'
                                : 'bg-brand-purple'
                            }`}
                          />
                        </div>
                      </div>

                      {/* Card Wrapper (Alternating Desktop Width) */}
                      <div className="w-full sm:w-1/2 pl-12 sm:pl-0 sm:px-8">
                        <Card
                          hoverEffect={true}
                          glow={status === 'LIVE'}
                          className={`p-6 border-white/10 ${
                            status === 'LIVE' ? 'border-emerald-500/40 bg-emerald-500/5' : ''
                          }`}
                        >
                          {/* Event Header */}
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <div className="flex items-center gap-2">
                              <span
                                className={`p-1.5 rounded-lg ${catStyle.bg} ${catStyle.text}`}
                              >
                                {iconMap[event.icon]}
                              </span>
                              <span
                                className={`text-[10px] font-mono font-bold tracking-wider uppercase px-2 py-0.5 rounded border ${catStyle.bg} ${catStyle.text} ${catStyle.border}`}
                              >
                                {event.categoryLabel}
                              </span>
                            </div>

                            {/* Status Badge */}
                            {status === 'LIVE' ? (
                              <Badge variant="green" icon={<Radio className="w-3 h-3 text-emerald-400" />}>
                                LIVE NOW
                              </Badge>
                            ) : status === 'COMPLETED' ? (
                              <Badge variant="cyan" icon={<CheckCircle2 className="w-3 h-3 text-cyan-400" />}>
                                COMPLETED
                              </Badge>
                            ) : (
                              <span className="text-[10px] font-mono text-gray-400 uppercase">
                                UPCOMING
                              </span>
                            )}
                          </div>

                          {/* Time */}
                          <div className="flex items-center gap-1.5 text-xs font-mono text-cyan-300 font-bold mb-2">
                            <Clock className="w-3.5 h-3.5" />
                            <span>{event.time}</span>
                          </div>

                          {/* Event Title */}
                          <h4 className="text-lg font-display font-bold text-white mb-2">
                            {event.title}
                          </h4>

                          {/* Description */}
                          <p className="text-xs sm:text-sm font-sans text-gray-400 leading-relaxed">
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
              <div className="mt-16 max-w-2xl mx-auto p-8 rounded-2xl glass-panel text-center border-brand-purple/40 bg-gradient-to-r from-brand-blue/10 via-brand-purple/10 to-brand-magenta/10">
                <Badge variant="purple" className="mb-3">
                  DAY 01 COMPLETE
                </Badge>
                <h4 className="text-2xl font-black text-white uppercase tracking-tight mb-2">
                  THE BUILD HAS BEGUN.
                </h4>
                <p className="text-sm text-gray-300 mb-6 font-medium">
                  Tomorrow: <span className="text-cyan-300">REFINE</span> → <span className="text-purple-300">SUBMIT</span> → <span className="text-pink-300">PRESENT</span> → <span className="text-amber-300">COMPETE</span>
                </p>
                <button
                  onClick={() => setActiveDayIndex(1)}
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold text-cyan-400 hover:text-white transition-colors"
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
