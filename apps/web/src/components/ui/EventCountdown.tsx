import React, { useState, useEffect } from 'react';
import { EVENT_TIMINGS } from '../../config/site';
import { Clock, Radio, CheckCircle } from 'lucide-react';

export type EventStatus =
  | 'BEFORE_EVENT'
  | 'DAY_ONE_LIVE'
  | 'BETWEEN_DAYS'
  | 'DAY_TWO_LIVE'
  | 'EVENT_CONCLUDED';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export const EventCountdown: React.FC = () => {
  const [status, setStatus] = useState<EventStatus>('BEFORE_EVENT');
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateState = () => {
      const now = new Date().getTime();

      const startMs = new Date(EVENT_TIMINGS.EVENT_START).getTime();
      const dayOneEndMs = new Date(EVENT_TIMINGS.DAY_ONE_END).getTime();
      const dayTwoStartMs = new Date(EVENT_TIMINGS.DAY_TWO_START).getTime();
      const eventEndMs = new Date(EVENT_TIMINGS.EVENT_END).getTime();

      let currentStatus: EventStatus = 'BEFORE_EVENT';
      let targetMs = startMs;

      if (now < startMs) {
        currentStatus = 'BEFORE_EVENT';
        targetMs = startMs;
      } else if (now >= startMs && now < dayOneEndMs) {
        currentStatus = 'DAY_ONE_LIVE';
      } else if (now >= dayOneEndMs && now < dayTwoStartMs) {
        currentStatus = 'BETWEEN_DAYS';
        targetMs = dayTwoStartMs;
      } else if (now >= dayTwoStartMs && now < eventEndMs) {
        currentStatus = 'DAY_TWO_LIVE';
      } else {
        currentStatus = 'EVENT_CONCLUDED';
      }

      setStatus(currentStatus);

      if (currentStatus === 'BEFORE_EVENT' || currentStatus === 'BETWEEN_DAYS') {
        const diff = Math.max(0, targetMs - now);
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        setTimeLeft({ days, hours, minutes, seconds });
      }
    };

    // Calculate immediately on mount
    calculateState();

    // Update every second
    const interval = setInterval(calculateState, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatDigit = (num: number) => String(num).padStart(2, '0');

  // STATE 2: DAY 1 LIVE
  if (status === 'DAY_ONE_LIVE') {
    return (
      <div className="my-8 max-w-md mx-auto p-4 rounded-2xl glass-panel border-emerald-500/40 bg-emerald-500/10 text-center shadow-xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-xs font-bold uppercase tracking-wider mb-2 animate-pulse">
          <Radio className="w-4 h-4 text-emerald-400" />
          <span>LIVE NOW • DAY 1</span>
        </div>
        <h4 className="text-xl font-black text-white uppercase tracking-tight">
          HackMatrix 1.0 Has Started!
        </h4>
        <p className="text-xs text-gray-300 font-mono mt-1">
          Day 1 Hacking Sprint • 09:00 AM – 03:00 PM IST
        </p>
      </div>
    );
  }

  // STATE 4: DAY 2 LIVE
  if (status === 'DAY_TWO_LIVE') {
    return (
      <div className="my-8 max-w-md mx-auto p-4 rounded-2xl glass-panel border-cyan-500/40 bg-cyan-500/10 text-center shadow-xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 font-mono text-xs font-bold uppercase tracking-wider mb-2 animate-pulse">
          <Radio className="w-4 h-4 text-cyan-400" />
          <span>LIVE NOW • DAY 2 (FINAL DAY)</span>
        </div>
        <h4 className="text-xl font-black text-white uppercase tracking-tight">
          HackMatrix 1.0 Final Sprint
        </h4>
        <p className="text-xs text-gray-300 font-mono mt-1">
          Final Presentations & Judging • 09:00 AM – 03:00 PM IST
        </p>
      </div>
    );
  }

  // STATE 5: EVENT CONCLUDED
  if (status === 'EVENT_CONCLUDED') {
    return (
      <div className="my-8 max-w-md mx-auto p-4 rounded-2xl glass-panel border-purple-500/40 bg-purple-500/10 text-center shadow-xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 font-mono text-xs font-bold uppercase tracking-wider mb-2">
          <CheckCircle className="w-4 h-4 text-purple-400" />
          <span>EVENT CONCLUDED</span>
        </div>
        <h4 className="text-xl font-black text-white uppercase tracking-tight">
          HackMatrix 1.0 Completed
        </h4>
        <p className="text-xs text-gray-300 font-mono mt-1">
          Thank you to all participants, mentors, and organizers!
        </p>
      </div>
    );
  }

  // STATE 1 & STATE 3: COUNTDOWN ACTIVE
  const eyebrowLabel =
    status === 'BETWEEN_DAYS' ? 'DAY 1 COMPLETE • DAY 2 STARTS IN' : 'EVENT STARTS IN';

  return (
    <div
      className="my-8 max-w-xl mx-auto text-center"
      aria-label="Time remaining until HackMatrix 1.0 begins"
    >
      <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full bg-white/5 border border-white/10">
        <Clock className="w-3.5 h-3.5 text-cyan-400" />
        <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
          {eyebrowLabel}
        </span>
      </div>

      {/* Countdown Digits Grid */}
      <div className="grid grid-cols-4 gap-2.5 sm:gap-4 max-w-lg mx-auto">
        {/* DAYS */}
        <div className="glass-panel p-3 sm:p-4 rounded-xl border-white/10 hover:border-brand-blue/40 transition-colors">
          <span className="block text-2xl sm:text-4xl font-mono font-black text-white tracking-tight">
            {formatDigit(timeLeft.days)}
          </span>
          <span className="block text-[10px] sm:text-xs font-mono text-gray-400 uppercase font-bold tracking-wider mt-1">
            DAYS
          </span>
        </div>

        {/* HOURS */}
        <div className="glass-panel p-3 sm:p-4 rounded-xl border-white/10 hover:border-brand-cyan/40 transition-colors">
          <span className="block text-2xl sm:text-4xl font-mono font-black text-cyan-300 tracking-tight">
            {formatDigit(timeLeft.hours)}
          </span>
          <span className="block text-[10px] sm:text-xs font-mono text-gray-400 uppercase font-bold tracking-wider mt-1">
            HOURS
          </span>
        </div>

        {/* MINUTES */}
        <div className="glass-panel p-3 sm:p-4 rounded-xl border-white/10 hover:border-brand-purple/40 transition-colors">
          <span className="block text-2xl sm:text-4xl font-mono font-black text-purple-300 tracking-tight">
            {formatDigit(timeLeft.minutes)}
          </span>
          <span className="block text-[10px] sm:text-xs font-mono text-gray-400 uppercase font-bold tracking-wider mt-1">
            MINS
          </span>
        </div>

        {/* SECONDS */}
        <div className="glass-panel p-3 sm:p-4 rounded-xl border-white/10 hover:border-pink-500/40 transition-colors">
          <span className="block text-2xl sm:text-4xl font-mono font-black text-pink-400 tracking-tight">
            {formatDigit(timeLeft.seconds)}
          </span>
          <span className="block text-[10px] sm:text-xs font-mono text-gray-400 uppercase font-bold tracking-wider mt-1">
            SECS
          </span>
        </div>
      </div>
    </div>
  );
};
