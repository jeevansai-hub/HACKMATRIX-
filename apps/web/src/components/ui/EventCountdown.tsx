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

    calculateState();
    const interval = setInterval(calculateState, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatDigit = (num: number) => String(num).padStart(2, '0');

  if (status === 'DAY_ONE_LIVE') {
    return (
      <div className="my-8 max-w-md mx-auto p-4 rounded-sm bg-signal-orange text-ink border-2 border-ink shadow-physical text-center">
        <div className="inline-flex items-center gap-2 px-3 py-0.5 bg-ink text-bone font-mono text-xs font-bold uppercase tracking-wider mb-2">
          <Radio className="w-3.5 h-3.5 text-signal-orange animate-pulse" />
          <span>LIVE NOW • DAY 1</span>
        </div>
        <h4 className="text-xl font-display font-extrabold uppercase">
          HackMatrix 1.0 Has Started!
        </h4>
        <p className="text-xs font-mono font-medium mt-1 text-ink/80">
          Day 1 Hacking Sprint • 08:30 AM – 03:30 PM IST
        </p>
      </div>
    );
  }

  if (status === 'DAY_TWO_LIVE') {
    return (
      <div className="my-8 max-w-md mx-auto p-4 rounded-sm bg-signal-orange text-ink border-2 border-ink shadow-physical text-center">
        <div className="inline-flex items-center gap-2 px-3 py-0.5 bg-ink text-bone font-mono text-xs font-bold uppercase tracking-wider mb-2">
          <Radio className="w-3.5 h-3.5 text-signal-orange animate-pulse" />
          <span>LIVE NOW • DAY 2 (FINAL DAY)</span>
        </div>
        <h4 className="text-xl font-display font-extrabold uppercase">
          HackMatrix 1.0 Final Sprint
        </h4>
        <p className="text-xs font-mono font-medium mt-1 text-ink/80">
          Final Presentations & Judging • 08:30 AM – 03:30 PM IST
        </p>
      </div>
    );
  }

  if (status === 'EVENT_CONCLUDED') {
    return (
      <div className="my-8 max-w-md mx-auto p-4 rounded-sm bg-stone border-2 border-ink shadow-physical text-center">
        <div className="inline-flex items-center gap-2 px-3 py-0.5 bg-ink text-bone font-mono text-xs font-bold uppercase tracking-wider mb-2">
          <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
          <span>EVENT CONCLUDED</span>
        </div>
        <h4 className="text-xl font-display font-extrabold text-ink uppercase">
          HackMatrix 1.0 Completed
        </h4>
        <p className="text-xs font-mono text-graphite mt-1">
          Thank you to all participants, mentors, and organizers!
        </p>
      </div>
    );
  }

  const eyebrowLabel =
    status === 'BETWEEN_DAYS' ? 'DAY 1 COMPLETE • DAY 2 STARTS IN' : 'EVENT STARTS IN';

  return (
    <div
      className="my-8 max-w-xl mx-auto text-center"
      aria-label="Time remaining until HackMatrix 1.0 begins"
    >
      <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 bg-stone rounded-sm border border-stone-border">
        <Clock className="w-3.5 h-3.5 text-signal-orange" />
        <span className="text-xs font-mono font-bold tracking-widest text-ink uppercase">
          {eyebrowLabel}
        </span>
      </div>

      {/* Editorial Countdown Digits Grid */}
      <div className="grid grid-cols-4 gap-2.5 sm:gap-4 max-w-md mx-auto">
        <div className="bg-stone p-3 sm:p-4 rounded-sm border border-stone-border shadow-physical-sm text-center">
          <span className="block text-2xl sm:text-4xl font-mono font-black text-signal-orange tracking-tight">
            {formatDigit(timeLeft.days)}
          </span>
          <span className="block text-[10px] sm:text-xs font-mono text-graphite uppercase font-bold tracking-wider mt-1 border-t border-stone-border pt-1">
            DAYS
          </span>
        </div>

        <div className="bg-stone p-3 sm:p-4 rounded-sm border border-stone-border shadow-physical-sm text-center">
          <span className="block text-2xl sm:text-4xl font-mono font-black text-ink tracking-tight">
            {formatDigit(timeLeft.hours)}
          </span>
          <span className="block text-[10px] sm:text-xs font-mono text-graphite uppercase font-bold tracking-wider mt-1 border-t border-stone-border pt-1">
            HOURS
          </span>
        </div>

        <div className="bg-stone p-3 sm:p-4 rounded-sm border border-stone-border shadow-physical-sm text-center">
          <span className="block text-2xl sm:text-4xl font-mono font-black text-ink tracking-tight">
            {formatDigit(timeLeft.minutes)}
          </span>
          <span className="block text-[10px] sm:text-xs font-mono text-graphite uppercase font-bold tracking-wider mt-1 border-t border-stone-border pt-1">
            MINS
          </span>
        </div>

        <div className="bg-stone p-3 sm:p-4 rounded-sm border border-stone-border shadow-physical-sm text-center">
          <span className="block text-2xl sm:text-4xl font-mono font-black text-cobalt tracking-tight">
            {formatDigit(timeLeft.seconds)}
          </span>
          <span className="block text-[10px] sm:text-xs font-mono text-graphite uppercase font-bold tracking-wider mt-1 border-t border-stone-border pt-1">
            SECS
          </span>
        </div>
      </div>
    </div>
  );
};
