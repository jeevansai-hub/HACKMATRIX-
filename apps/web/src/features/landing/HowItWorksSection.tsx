import React, { useState } from 'react';
import { HOW_IT_WORKS } from '../../config/site';
import {
  ClipboardPenLine,
  GitBranch,
  MapPin,
  Code2,
  Presentation,
  Trophy,
  ArrowRight,
} from 'lucide-react';

const iconMap: Record<number, React.ReactNode> = {
  0: <ClipboardPenLine className="w-6 h-6 text-amber-400" aria-hidden="true" />,
  1: <GitBranch className="w-6 h-6 text-amber-400" aria-hidden="true" />,
  2: <MapPin className="w-6 h-6 text-amber-400" aria-hidden="true" />,
  3: <Code2 className="w-6 h-6 text-amber-400" aria-hidden="true" />,
  4: <Presentation className="w-6 h-6 text-amber-400" aria-hidden="true" />,
  5: <Trophy className="w-6 h-6 text-amber-400" aria-hidden="true" />,
};

const stepTaglines = [
  'START YOUR JOURNEY',
  'SELECT YOUR CHALLENGE TRACK',
  '13 AUGUST 2026 • VIIT DUVVADA',
  'CODE NON-STOP OVER 2 DAYS',
  'PITCH TO JUDGING PANEL',
  'PRIZE POOL & RECOGNITION',
];

export const HowItWorksSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);
  const currentStepData = HOW_IT_WORKS[activeStep];

  return (
    <section id="how-it-works" className="py-20 sm:py-28 relative bg-surface-card/40 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-8">
          <span className="font-mono text-xs font-bold text-cyan-400 tracking-wider uppercase">
            04 / PARTICIPANT JOURNEY
          </span>
          <span className="font-mono text-xs text-gray-500 uppercase tracking-widest hidden sm:inline">
            HACKMATRIX 1.0 / STEPS
          </span>
        </div>

        <h2 className="text-4xl sm:text-6xl md:text-7xl font-display font-bold text-white uppercase tracking-tight mb-4">
          HOW HACKMATRIX WORKS.
        </h2>
        <p className="text-base sm:text-lg font-sans text-gray-400 max-w-2xl mb-16">
          From registration to final presentation, follow the six stages of the HackMatrix 1.0 experience.
        </p>

        {/* Desktop Horizontal Journey Rail (hidden on mobile) */}
        <div className="hidden lg:block mb-12">
          {/* Horizontal Progress Bar Rail */}
          <div className="relative mb-12">
            <div className="absolute top-5 left-[8%] right-[8%] h-0.5 bg-white/10" />
            <div
              className="absolute top-5 left-[8%] h-0.5 bg-amber-400 transition-all duration-300"
              style={{ width: `${(activeStep / (HOW_IT_WORKS.length - 1)) * 84}%` }}
            />

            {/* 6 Step Nodes */}
            <div className="relative z-10 grid grid-cols-6 gap-2 text-center">
              {HOW_IT_WORKS.map((stepItem, idx) => {
                const isActive = activeStep === idx;
                const stepNum = stepItem.step || `0${idx + 1}`;
                return (
                  <button
                    key={stepNum}
                    onClick={() => setActiveStep(idx)}
                    className="group flex flex-col items-center focus:outline-none"
                  >
                    <div
                      className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                        isActive
                          ? 'bg-amber-400 border-amber-400 text-black shadow-lg shadow-amber-400/20 scale-110'
                          : 'bg-background border-white/20 text-gray-400 group-hover:border-white/40 group-hover:text-white'
                      }`}
                    >
                      <span className="font-mono text-xs font-bold">{stepNum}</span>
                    </div>

                    <span
                      className={`mt-3 font-display font-bold text-xs uppercase tracking-tight transition-colors ${
                        isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'
                      }`}
                    >
                      {stepItem.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Desktop Active Step Presentation Area */}
          <div className="glass-panel p-10 rounded-2xl border border-white/10 relative overflow-hidden bg-gradient-to-b from-surface-card to-surface/90 min-h-[300px] flex flex-col justify-between">
            <span className="absolute top-4 right-6 font-mono text-9xl font-black text-white/[0.04] select-none pointer-events-none">
              {currentStepData.step || `0${activeStep + 1}`}
            </span>

            <div className="relative z-10 space-y-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded border border-amber-500/30">
                  STAGE {currentStepData.step || `0${activeStep + 1}`} OF 06
                </span>
                <div className="p-2 rounded-lg bg-white/5">
                  {iconMap[activeStep]}
                </div>
              </div>

              <h3 className="text-3xl sm:text-5xl font-display font-bold text-white uppercase tracking-tight">
                {currentStepData.title}
              </h3>

              <span className="block font-mono text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                {stepTaglines[activeStep]}
              </span>

              <p className="text-base sm:text-lg font-sans text-gray-300 leading-relaxed max-w-3xl">
                {currentStepData.desc}
              </p>
            </div>

            {/* Step Navigation Controls */}
            <div className="pt-6 border-t border-white/10 flex items-center justify-between font-mono text-xs relative z-10 mt-6">
              <span className="text-gray-500 uppercase tracking-wider">
                CLICK NODES TO NAVIGATE STAGES
              </span>
              {activeStep < HOW_IT_WORKS.length - 1 && (
                <button
                  onClick={() => setActiveStep((prev) => prev + 1)}
                  className="text-amber-400 hover:text-white font-bold inline-flex items-center gap-2 transition-colors"
                >
                  <span>NEXT STAGE</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Vertical Timeline (visible on lg:hidden) */}
        <div className="lg:hidden relative pl-6 border-l-2 border-white/10 space-y-10">
          {HOW_IT_WORKS.map((stepItem, idx) => {
            const stepNum = stepItem.step || `0${idx + 1}`;
            return (
              <div key={stepNum} className="relative group">
                {/* Timeline Node */}
                <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-amber-400 border-2 border-background shadow-md shadow-amber-400/20" />

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-amber-400">
                      {stepNum}
                    </span>
                    <span className="font-mono text-[10px] text-gray-500 uppercase tracking-wider">
                      {stepTaglines[idx]}
                    </span>
                  </div>

                  <h3 className="text-xl font-display font-bold text-white uppercase tracking-tight">
                    {stepItem.title}
                  </h3>

                  <p className="text-sm font-sans text-gray-300 leading-relaxed">
                    {stepItem.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
