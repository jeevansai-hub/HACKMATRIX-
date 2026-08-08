import React from 'react';
import { SectionHeader } from '../../components/ui/SectionHeader';
import { Card } from '../../components/ui/Card';
import { Sparkles, Code2, Users2, Rocket } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';

export const AboutSection: React.FC = () => {
  const highlights = [
    {
      title: 'Real-World Challenges',
      desc: 'Address tangible industrial and societal problems across emerging technology sectors.',
      icon: <Code2 className="w-5 h-5 text-cyan-400" />,
    },
    {
      title: 'Peer Collaboration',
      desc: 'Form high-performing teams, exchange ideas, and build lasting technical networks.',
      icon: <Users2 className="w-5 h-5 text-purple-400" />,
    },
    {
      title: 'Hands-on Mentorship',
      desc: 'Receive continuous guidance from experienced faculty and technical domain leaders.',
      icon: <Sparkles className="w-5 h-5 text-emerald-400" />,
    },
    {
      title: 'Prototype to Impact',
      desc: 'Transform conceptual code into working, scalable prototypes ready for presentation.',
      icon: <Rocket className="w-5 h-5 text-pink-400" />,
    },
  ];

  return (
    <section id="about" className="py-20 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="ABOUT THE HACKATHON"
          title="Build Ideas. Create Impact."
          subtitle={`${SITE_CONFIG.name} is a 2-day national hackathon organized by the Department of Artificial Intelligence & Data Science at ${SITE_CONFIG.institution}, in association with Matrix Club and IEEE CIS SBC.`}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Main Story Panel */}
          <div className="lg:col-span-7">
            <Card hoverEffect={false} className="p-8 sm:p-10 border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-brand-blue/10 rounded-full blur-3xl" />
              
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-4 leading-tight">
                Empowering the Next Generation of Tech Innovators
              </h3>

              <p className="text-gray-300 font-sans leading-relaxed mb-6">
                HackMatrix 1.0 brings together passionate student developers, machine learning practitioners, cloud architects, hardware enthusiasts, and designers under one roof at the state-of-the-art <span className="text-cyan-300 font-semibold">{SITE_CONFIG.venue}</span>.
              </p>

              <p className="text-gray-300 font-sans leading-relaxed mb-8">
                Over 2 intense days, participants collaborate to ideate, architect, and deploy functioning software and hardware solutions. Whether you are passionate about artificial intelligence, defensive cybersecurity, cloud infrastructure, or robotics, HackMatrix provides the launchpad to turn your vision into reality.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                <div>
                  <span className="block text-2xl sm:text-3xl font-extrabold text-cyan-400 font-mono">
                    2 DAYS
                  </span>
                  <span className="text-xs text-gray-400 font-mono uppercase">
                    Intensive Sprint
                  </span>
                </div>
                <div>
                  <span className="block text-2xl sm:text-3xl font-extrabold text-purple-400 font-mono">
                    5 TRACKS
                  </span>
                  <span className="text-xs text-gray-400 font-mono uppercase">
                    Tech Domains
                  </span>
                </div>
              </div>
            </Card>
          </div>

          {/* 4 Feature Highlights Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {highlights.map((item, idx) => (
              <Card key={idx} hoverEffect={true} className="p-5 border-white/10 hover:border-brand-purple/40">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-white/5 flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-base font-display font-bold text-white mb-1">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm font-sans text-gray-400 leading-relaxed">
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
