import React from 'react';
import { Terminal, ShieldCheck, Mail, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';

interface FooterProps {
  onRegisterClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onRegisterClick }) => {
  return (
    <footer className="bg-surface-card border-t border-white/10 pt-16 pb-12 text-gray-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Col 1 & 2: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-brand-gradient flex items-center justify-center text-white">
                <Terminal className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white">
                HACKMATRIX <span className="text-cyan-400 font-mono text-sm">1.0</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-sm">
              {SITE_CONFIG.shortTagline} organized by the Department of Artificial Intelligence & Data Science at {SITE_CONFIG.institution}.
            </p>

            <div className="flex items-center gap-2 text-xs font-mono text-cyan-300">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span>BUILD TODAY. SECURE TOMORROW.</span>
            </div>
          </div>

          {/* Col 3: Quick Navigation */}
          <div>
            <h4 className="font-mono text-xs font-bold text-white uppercase tracking-wider mb-4">
              QUICK NAVIGATION
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#about" className="hover:text-white transition-colors">About Event</a></li>
              <li><a href="#domains" className="hover:text-white transition-colors">Hackathon Domains</a></li>
              <li><a href="#timeline" className="hover:text-white transition-colors">Event Timeline</a></li>
              <li><a href="#prizes" className="hover:text-white transition-colors">Prize Pool</a></li>
              <li><a href="#rules" className="hover:text-white transition-colors">Rules & Guidelines</a></li>
              <li><a href="#coordinators" className="hover:text-white transition-colors">Coordinators</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQs</a></li>
            </ul>
          </div>

          {/* Col 4: Organizers */}
          <div>
            <h4 className="font-mono text-xs font-bold text-white uppercase tracking-wider mb-4">
              ORGANIZERS
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li className="text-gray-200 font-semibold">{SITE_CONFIG.institution}</li>
              <li>{SITE_CONFIG.department}</li>
              <li className="text-cyan-400">Matrix Club</li>
              <li className="text-purple-400">IEEE CIS SBC</li>
            </ul>
          </div>

          {/* Col 5: Location & Contact */}
          <div>
            <h4 className="font-mono text-xs font-bold text-white uppercase tracking-wider mb-4">
              VENUE & CONTACT
            </h4>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.venue}, {SITE_CONFIG.broaderLocation}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-purple-400 flex-shrink-0" />
                <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="hover:text-white transition-colors">
                  {SITE_CONFIG.contactEmail}
                </a>
              </div>
              <div className="pt-2">
                <button
                  onClick={onRegisterClick}
                  className="px-3 py-1.5 rounded-lg bg-brand-blue/20 text-cyan-300 border border-brand-blue/40 text-xs font-bold font-mono hover:bg-brand-blue/30 transition-colors"
                >
                  REGISTER NOW →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 font-mono">
          <p>© 2026 HackMatrix 1.0 — {SITE_CONFIG.institution}. All rights reserved.</p>
          <p className="text-gray-400">Designed & Developed for HackMatrix 1.0 MVP</p>
        </div>
      </div>
    </footer>
  );
};
