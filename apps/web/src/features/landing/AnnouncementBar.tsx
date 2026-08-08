import React, { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';

interface AnnouncementBarProps {
  onRegisterClick: () => void;
}

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({ onRegisterClick }) => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-brand-gradient text-white text-xs sm:text-sm py-2 px-4 relative z-50 border-b border-white/10 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap mx-auto sm:mx-0">
          <span className="font-bold tracking-wider bg-white/20 px-2 py-0.5 rounded text-[10px] uppercase">
            Official Announcement
          </span>
          <span className="font-semibold">{SITE_CONFIG.name}</span>
          <span className="hidden md:inline text-white/60">•</span>
          <span className="hidden md:inline text-cyan-200">{SITE_CONFIG.dates}</span>
          <span className="hidden sm:inline text-white/60">•</span>
          <span className="text-emerald-300 font-bold animate-pulse">REGISTRATIONS OPEN</span>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={onRegisterClick}
            className="hidden sm:flex items-center gap-1 font-bold text-xs hover:underline text-amber-300 hover:text-white transition-colors"
          >
            <span>REGISTER NOW</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setIsVisible(false)}
            className="text-white/70 hover:text-white p-0.5 rounded transition-colors"
            aria-label="Close Announcement"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
