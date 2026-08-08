import { useState, useEffect } from 'react';
import { AnnouncementBar } from './features/landing/AnnouncementBar';
import { Navbar } from './features/landing/Navbar';
import { HeroSection } from './features/landing/HeroSection';
import { QuickFactsSection } from './features/landing/QuickFactsSection';
import { AboutSection } from './features/landing/AboutSection';
import { WhyParticipateSection } from './features/landing/WhyParticipateSection';
import { DomainsSection } from './features/landing/DomainsSection';
import { HowItWorksSection } from './features/landing/HowItWorksSection';
import { TimelineSection } from './features/landing/TimelineSection';
import { PrizeSection } from './features/landing/PrizeSection';
import { RulesSection } from './features/landing/RulesSection';
import { OrganizersSection } from './features/landing/OrganizersSection';
import { CoordinatorsSection } from './features/landing/CoordinatorsSection';
import { FaqSection } from './features/landing/FaqSection';
import { FinalCtaSection } from './features/landing/FinalCtaSection';
import { Footer } from './features/landing/Footer';
import { RegistrationModal } from './features/landing/RegistrationModal';

export default function App() {
  const [registrationModalOpen, setRegistrationModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const handleOpenRegistration = () => {
    setRegistrationModalOpen(true);
  };

  const handleCloseRegistration = () => {
    setRegistrationModalOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'domains', 'timeline', 'prizes', 'rules', 'coordinators', 'faq'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-gray-100 selection:bg-brand-blue selection:text-white relative">
      {/* 01. Top Announcement Bar */}
      <AnnouncementBar onRegisterClick={handleOpenRegistration} />

      {/* 02. Sticky Navbar */}
      <Navbar onRegisterClick={handleOpenRegistration} activeSection={activeSection} />

      {/* 03. Hero Section */}
      <HeroSection onRegisterClick={handleOpenRegistration} />

      {/* 04. Event Quick Facts Snapshot */}
      <QuickFactsSection />

      {/* 05. About HackMatrix */}
      <AboutSection />

      {/* 06. Why Participate (5 Pillars) */}
      <WhyParticipateSection />

      {/* 07. Hackathon Domains */}
      <DomainsSection onRegisterClick={handleOpenRegistration} />

      {/* 08. How HackMatrix Works */}
      <HowItWorksSection />

      {/* 09. Event Timeline (Day 1 & Day 2) */}
      <TimelineSection />

      {/* 10. Prize Pool (₹10,000+) */}
      <PrizeSection onRegisterClick={handleOpenRegistration} />

      {/* 11. Rules & Eligibility */}
      <RulesSection />

      {/* 12. Organizers & Associations */}
      <OrganizersSection />

      {/* 13. Coordinators (Faculty & Students) */}
      <CoordinatorsSection />

      {/* 14. FAQ Accordion */}
      <FaqSection />

      {/* 15. Final Registration CTA */}
      <FinalCtaSection onRegisterClick={handleOpenRegistration} />

      {/* 16. Footer */}
      <Footer onRegisterClick={handleOpenRegistration} />

      {/* Registration Modal */}
      <RegistrationModal isOpen={registrationModalOpen} onClose={handleCloseRegistration} />
    </div>
  );
}
