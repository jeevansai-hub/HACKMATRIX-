import React from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Card } from '../../components/ui/Card';
import { Code2, Users2, Sparkles, Rocket } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';

export const AboutSection: React.FC = () => {
  const highlights = [
    {
      num: '01',
      title: 'Real-World Challenges',
      desc: 'Address tangible industrial and societal problems across emerging technology sectors.',
      icon: <Code2 className="w-5 h-5 text-signal-orange" />,
    },
    {
      num: '02',
      title: 'Peer Collaboration',
      desc: 'Form high-performing teams, exchange ideas, and build lasting technical networks.',
      icon: <Users2 className="w-5 h-5 text-cobalt" />,
    },
    {
      num: '03',
      title: 'Hands-on Mentorship',
      desc: 'Receive continuous guidance from experienced faculty and technical domain leaders.',
      icon: <Sparkles className="w-5 h-5 text-ink" />,
    },
    {
      num: '04',
      title: 'Prototype to Impact',
      desc: 'Transform conceptual code into working, scalable prototypes ready for presentation.',
      icon: <Rocket className="w-5 h-5 text-signal-orange" />,
    },
  ];

  return (
    <section id="about" className="py-20 sm:py-28 relative border-b border-stone-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="01 // ABOUT THE HACKATHON"
          title="Build Ideas. Create Impact."
          subtitle={`${SITE_CONFIG.name} is a 2-day national hackathon organized by the Department of Artificial Intelligence & Data Science at ${SITE_CONFIG.institution}, in association with Matrix Club and IEEE CIS SBC.`}
          badgeVariant="orange"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Main Story Magazine Panel */}
          <div className="lg:col-span-7">
            <Card hoverEffect={false} className="p-8 sm:p-10 border-stone-border bg-stone">
              <span className="text-xs font-mono font-bold text-cobalt uppercase tracking-widest block mb-3">
                INSTITUTIONAL VISION // VIIT DUVVADA
              </span>

              <h3 className="text-2xl sm:text-4xl font-display font-extrabold text-ink mb-4 uppercase leading-tight">
                Empowering Next-Gen Innovators
              </h3>

              <p className="text-graphite font-sans leading-relaxed mb-6 text-sm sm:text-base">
                HackMatrix 1.0 brings together passionate student developers, machine learning practitioners, cloud architects, hardware enthusiasts, and designers under one roof at the state-of-the-art <span className="text-ink font-bold">{SITE_CONFIG.venue}</span>.
              </p>

              <p className="text-graphite font-sans leading-relaxed mb-8 text-sm sm:text-base">
                Over 2 intense days, participants collaborate to ideate, architect, and deploy functioning software and hardware solutions across AI, Cloud, Cybersecurity, and Robotics.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-stone-border">
                <div>
                  <span className="block text-3xl font-mono font-black text-signal-orange">
                    02 DAYS
                  </span>
                  <span className="text-xs text-graphite font-mono uppercase">
                    Intensive Sprint
                  </span>
                </div>
                <div>
                  <span className="block text-3xl font-mono font-black text-ink">
                    05 TRACKS
                  </span>
                  <span className="text-xs text-graphite font-mono uppercase">
                    Problem Domains
                  </span>
                </div>
              </div>
            </Card>
          </div>

          {/* 4 Feature Highlights Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {highlights.map((item, idx) => (
              <Card key={idx} hoverEffect={true} className="p-5 border-stone-border bg-bone">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-sm bg-stone border border-stone-border flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-graphite block uppercase font-bold">
                      {item.num} // HIGHLIGHT
                    </span>
                    <h4 className="text-base font-bold text-ink mb-1">
                      {item.title}
                    </h4>
                    <p className="text-xs text-graphite leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
