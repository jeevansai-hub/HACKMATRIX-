import React, { useState } from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { FACULTY_COORDINATORS, STUDENT_COORDINATORS, SITE_CONFIG } from '../../config/site';
import { UserCheck, Users, Mail, Phone, MessageSquare } from 'lucide-react';

export const CoordinatorsSection: React.FC = () => {
  const [contactModalOpen, setContactModalOpen] = useState(false);

  return (
    <section id="coordinators" className="py-20 sm:py-28 relative bg-bone border-b border-stone-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="09 // EVENT COORDINATORS"
          title="Faculty & Student Leadership"
          subtitle="Meet the organizing team behind HackMatrix 1.0."
          badgeVariant="orange"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
          {/* Faculty Coordinators Panel */}
          <Card hoverEffect={false} className="p-8 border-stone-border bg-stone">
            <div className="flex items-center gap-3 mb-6 pb-3 border-b border-stone-border">
              <div className="p-2.5 rounded-sm bg-ink text-bone">
                <UserCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-display font-extrabold text-ink uppercase">Faculty Coordinators</h3>
                <span className="text-xs text-graphite font-mono">Department of AI & DS, VIIT</span>
              </div>
            </div>

            <div className="space-y-4">
              {FACULTY_COORDINATORS.map((faculty, idx) => (
                <div key={idx} className="p-4 rounded-sm bg-bone border border-stone-border flex items-center justify-between">
                  <div>
                    <h4 className="text-base font-bold text-ink">{faculty.name}</h4>
                    <span className="text-xs text-cobalt font-mono">{faculty.dept}</span>
                  </div>
                  <Badge variant="orange">{faculty.role}</Badge>
                </div>
              ))}
            </div>
          </Card>

          {/* Student Lead Coordinators Panel */}
          <Card hoverEffect={false} className="p-8 border-stone-border bg-stone">
            <div className="flex items-center gap-3 mb-6 pb-3 border-b border-stone-border">
              <div className="p-2.5 rounded-sm bg-signal-orange text-ink">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-display font-extrabold text-ink uppercase">Student Lead Coordinators</h3>
                <span className="text-xs text-graphite font-mono">Matrix Club & IEEE CIS SBC</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {STUDENT_COORDINATORS.map((student, idx) => (
                <div key={idx} className="p-3.5 rounded-sm bg-bone border border-stone-border">
                  <h4 className="text-sm font-bold text-ink mb-0.5">{student.name}</h4>
                  <span className="text-xs text-graphite font-mono block">{student.role}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Contact Modal Trigger */}
        <div className="max-w-2xl mx-auto text-center">
          <Button
            variant="secondary"
            size="lg"
            onClick={() => setContactModalOpen(true)}
            icon={<MessageSquare className="w-5 h-5 text-signal-orange" />}
          >
            CONTACT EVENT COORDINATORS →
          </Button>
        </div>
      </div>

      {/* Coordinators Contact Details Modal */}
      <Modal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        title="Contact Event Coordinators"
        subtitle={`Reach out to the HackMatrix 1.0 organizing committee at ${SITE_CONFIG.institution}`}
        maxWidth="lg"
      >
        <div className="space-y-6">
          <div className="p-4 rounded-sm bg-stone border border-stone-border flex items-center gap-3">
            <Mail className="w-5 h-5 text-signal-orange flex-shrink-0" />
            <div>
              <span className="text-xs text-graphite font-mono uppercase block">Official Email</span>
              <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-sm font-mono font-bold text-ink hover:underline">
                {SITE_CONFIG.contactEmail}
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-mono font-bold text-ink uppercase tracking-wider mb-3">
              Student Lead Contacts:
            </h4>
            <div className="space-y-2">
              {STUDENT_COORDINATORS.map((coordinator, idx) => (
                <div key={idx} className="p-3 rounded-sm bg-stone border border-stone-border flex items-center justify-between">
                  <div>
                    <span className="text-sm font-bold text-ink block">{coordinator.name}</span>
                    <span className="text-xs text-graphite font-mono">{coordinator.role}</span>
                  </div>
                  <Badge variant="orange" icon={<Phone className="w-3 h-3" />}>
                    VIIT Lead
                  </Badge>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <Button variant="ghost" fullWidth onClick={() => setContactModalOpen(false)}>
              CLOSE WINDOW
            </Button>
          </div>
        </div>
      </Modal>
    </section>
  );
};
