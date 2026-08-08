import React from 'react';
import { Modal } from '../../components/ui/Modal';
import { Button } from '../../components/ui/Button';
import { SITE_CONFIG } from '../../config/site';
import { ExternalLink, CheckCircle2 } from 'lucide-react';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RegistrationModal: React.FC<RegistrationModalProps> = ({ isOpen, onClose }) => {
  const handleProceedToForm = () => {
    window.open(SITE_CONFIG.registrationUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="HackMatrix 1.0 Team Registration"
      subtitle={`Official registration for 13–14 August 2026 at ${SITE_CONFIG.institution}`}
      maxWidth="lg"
    >
      <div className="space-y-6">
        {/* Registration Event Spec Highlights */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
            <span className="text-[10px] font-mono text-gray-400 uppercase block">TEAM SIZE</span>
            <span className="text-sm font-bold text-white">{SITE_CONFIG.teamSize}</span>
          </div>

          <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
            <span className="text-[10px] font-mono text-gray-400 uppercase block">ENTRY FEE</span>
            <span className="text-sm font-bold text-cyan-300">{SITE_CONFIG.fee}</span>
          </div>

          <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center col-span-2 sm:col-span-1">
            <span className="text-[10px] font-mono text-gray-400 uppercase block">DATES</span>
            <span className="text-sm font-bold text-purple-300">{SITE_CONFIG.dates}</span>
          </div>
        </div>

        {/* Step-by-Step Registration Instructions */}
        <div>
          <h4 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider mb-3">
            REGISTRATION STEPS:
          </h4>
          <div className="space-y-2.5 text-xs sm:text-sm text-gray-300">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
              <span>Gather your team details (Team Name, Lead Contact, Member Details, Department, Year).</span>
            </div>
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
              <span>Select your primary domain track (AI/ML, Cloud, Cybersecurity, Robotics, or Open Tech).</span>
            </div>
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>Complete the registration fee payment (₹400 per team) as instructed on the official form.</span>
            </div>
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
              <span>Receive confirmation and report to Aryabhatta Centre for Computing, VIIT on 13th August.</span>
            </div>
          </div>
        </div>

        {/* Primary Action Button */}
        <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3">
          <Button
            variant="primary"
            size="lg"
            fullWidth
            onClick={handleProceedToForm}
            icon={<ExternalLink className="w-4 h-4" />}
          >
            PROCEED TO OFFICIAL REGISTRATION FORM
          </Button>
          <Button variant="ghost" size="lg" onClick={onClose}>
            CANCEL
          </Button>
        </div>
      </div>
    </Modal>
  );
};
