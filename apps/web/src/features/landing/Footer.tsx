import React from 'react';
import { ShieldCheck, Mail, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';

interface FooterProps {
  onRegisterClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onRegisterClick }) => {
  return (
    <footer className="bg-bone text-ink border-t border-stone-border pt-16 pb-12 text-sm font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-stone-border">
          {/* Col 1 & 2: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-ink text-bone font-display font-extrabold flex items-center justify-center text-sm border border-ink">
                M
              </div>
              <span className="font-display font-extrabold text-xl tracking-tight text-ink uppercase">
                HACK<span className="text-signal-orange">MATRIX</span>
                <span className="font-mono text-xs font-bold text-graphite ml-1.5 align-top">
                  ■ 1.0
                </span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-graphite leading-relaxed max-w-sm">
              {SITE_CONFIG.shortTagline} organized by the Department of Artificial Intelligence & Data Science at {SITE_CONFIG.institution}.
            </p>

            <div className="flex items-center gap-2 text-xs font-mono font-bold text-cobalt">
              <ShieldCheck className="w-4 h-4 text-signal-orange" />
              <span>BUILD TODAY. SECURE TOMORROW.</span>
            </div>
          </div>

          {/* Col 3: Quick Navigation */}
          <div>
            <h4 className="font-mono text-xs font-bold text-ink uppercase tracking-wider mb-4">
              QUICK NAVIGATION
            </h4>
            <ul className="space-y-2.5 text-xs font-mono font-bold text-graphite">
              <li><a href="#about" className="hover:text-signal-orange transition-colors">About Event</a></li>
              <li><a href="#domains" className="hover:text-signal-orange transition-colors">Hackathon Domains</a></li>
              <li><a href="#timeline" className="hover:text-signal-orange transition-colors">Event Timeline</a></li>
              <li><a href="#prizes" className="hover:text-signal-orange transition-colors">Prize Pool</a></li>
              <li><a href="#rules" className="hover:text-signal-orange transition-colors">Rules & Guidelines</a></li>
              <li><a href="#coordinators" className="hover:text-signal-orange transition-colors">Coordinators</a></li>
              <li><a href="#faq" className="hover:text-signal-orange transition-colors">FAQs</a></li>
            </ul>
          </div>

          {/* Col 4: Organizers */}
          <div>
            <h4 className="font-mono text-xs font-bold text-ink uppercase tracking-wider mb-4">
              ORGANIZERS
            </h4>
            <ul className="space-y-2.5 text-xs text-graphite font-sans">
              <li className="text-ink font-bold">{SITE_CONFIG.institution}</li>
              <li>{SITE_CONFIG.department}</li>
              <li className="text-signal-orange font-bold">Matrix Club</li>
              <li className="text-cobalt font-bold">IEEE CIS SBC</li>
            </ul>
          </div>

          {/* Col 5: Location & Contact */}
          <div>
            <h4 className="font-mono text-xs font-bold text-ink uppercase tracking-wider mb-4">
              VENUE & CONTACT
            </h4>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-signal-orange flex-shrink-0 mt-0.5" />
                <span className="text-graphite">{SITE_CONFIG.venue}, {SITE_CONFIG.broaderLocation}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-cobalt flex-shrink-0" />
                <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="font-mono text-ink hover:underline">
                  {SITE_CONFIG.contactEmail}
                </a>
              </div>
              <div className="pt-2">
                <button
                  onClick={onRegisterClick}
                  className="px-3 py-1.5 bg-ink text-bone font-mono text-xs font-bold uppercase tracking-wider hover:bg-signal-orange hover:text-ink transition-colors"
                >
                  REGISTER NOW →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-graphite font-mono">
          <p>© 2026 HackMatrix 1.0 — {SITE_CONFIG.institution}. All rights reserved.</p>
          <p className="text-ink font-bold">Designed for HackMatrix 1.0 MVP</p>
        </div>
      </div>
    </footer>
  );
};
