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
    <div className="bg-signal-orange text-ink text-xs font-mono py-2 px-4 relative z-50 border-b border-ink font-semibold">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap mx-auto sm:mx-0">
          <span className="font-bold tracking-wider bg-ink text-bone px-2 py-0.5 rounded-none uppercase text-[10px]">
            ANNOUNCEMENT
          </span>
          <span className="font-bold">{SITE_CONFIG.name}</span>
          <span className="hidden md:inline opacity-40">•</span>
          <span className="hidden md:inline font-bold">{SITE_CONFIG.dates}</span>
          <span className="hidden sm:inline opacity-40">•</span>
          <span className="bg-ink text-signal-orange font-bold uppercase px-2 py-0.5 text-[10px]">
            REGISTRATIONS OPEN
          </span>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={onRegisterClick}
            className="hidden sm:flex items-center gap-1 font-bold hover:underline text-ink uppercase"
          >
            <span>REGISTER NOW</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setIsVisible(false)}
            className="text-ink/80 hover:text-ink p-0.5 transition-colors"
            aria-label="Close Announcement"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
