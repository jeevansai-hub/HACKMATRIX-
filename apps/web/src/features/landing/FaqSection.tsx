import React from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Accordion } from '../../components/ui/Accordion';
import { FAQS } from '../../config/site';

export const FaqSection: React.FC = () => {
  return (
    <section id="faq" className="py-20 sm:py-28 relative bg-bone border-b border-stone-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="10 // FREQUENTLY ASKED QUESTIONS"
          title="Got Questions? We Have Answers."
          subtitle="Everything you need to know about HackMatrix 1.0 participation, venue, rules, and prizes."
          badgeVariant="orange"
        />

        <Accordion items={FAQS} />
      </div>
    </section>
  );
};
