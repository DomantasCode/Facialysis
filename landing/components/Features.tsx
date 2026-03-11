import React from 'react';
import { Fingerprint, HeartPulse, Dna, Compass, Zap, BookOpen } from 'lucide-react';

const features = [
  {
    id: "01",
    title: "Ancestral Heritage",
    description: "Trace biological features back to specific lineages. Understand the survival strengths written in your DNA.",
    icon: <Dna className="w-6 h-6" />,
    colSpan: "lg:col-span-2",
    bgClass: "bg-navy-900 text-white relative overflow-hidden",
    textClass: "text-gray-300",
    iconClass: "text-gold-400 bg-white/10",
    pattern: true
  },
  {
    id: "02",
    title: "Personality Archetype",
    description: "Warrior, Sage, Nurturer, or Visionary? Decode your natural behavioral patterns.",
    icon: <Fingerprint className="w-6 h-6" />,
    colSpan: "lg:col-span-1",
    bgClass: "bg-white border border-gray-100",
    textClass: "text-gray-500",
    iconClass: "text-navy-900 bg-navy-50",
    pattern: false
  },
  {
    id: "03",
    title: "Vitality Score",
    description: "Assess your constitutional strength and hidden energy reserves with medical-grade precision.",
    icon: <Zap className="w-6 h-6" />,
    colSpan: "lg:col-span-1",
    bgClass: "bg-white border border-gray-100",
    textClass: "text-gray-500",
    iconClass: "text-gold-600 bg-gold-50",
    pattern: false
  },
  {
    id: "04",
    title: "Stress Markers",
    description: "Identify where your body holds tension. Learn somatic release techniques tailored to your face structure.",
    icon: <HeartPulse className="w-6 h-6" />,
    colSpan: "lg:col-span-2",
    bgClass: "bg-[#f4f1ea] border border-[#e5e0d6]",
    textClass: "text-navy-800/80",
    iconClass: "text-navy-900 bg-white",
    pattern: true
  },
  {
    id: "05",
    title: "Life Purpose",
    description: "Align your career and relationships with your natural biological inclinations.",
    icon: <Compass className="w-6 h-6" />,
    colSpan: "lg:col-span-1",
    bgClass: "bg-white border border-gray-100",
    textClass: "text-gray-500",
    iconClass: "text-gold-700 bg-gold-50",
    pattern: false
  },
  {
    id: "06",
    title: "15-Page PDF Report",
    description: "A beautiful keepsake document you can reference for years.",
    icon: <BookOpen className="w-6 h-6" />,
    colSpan: "lg:col-span-2",
    bgClass: "bg-navy-800 text-white relative overflow-hidden",
    textClass: "text-gray-300",
    iconClass: "text-white bg-white/20",
    pattern: true
  }
];

export const Features: React.FC = () => {
  return (
    <section className="py-16 lg:py-20 bg-white relative">
        {/* Decorative Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(#f0f0f0_1px,transparent_1px),linear-gradient(90deg,#f0f0f0_1px,transparent_1px)] bg-[size:40px_40px] opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-50 border border-gold-100 text-gold-600 text-xs font-bold tracking-wider uppercase mb-4">
             <span className="w-2 h-2 rounded-full bg-gold-500 animate-pulse"></span>
             Deep Analysis
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-medium text-navy-900 mb-6">
            The Blueprint of <span className="italic relative inline-block">
                You
                {/* Underline swoosh */}
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-gold-400 opacity-60" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="2" fill="none" />
                </svg>
            </span>
          </h2>
          <p className="text-lg text-gray-500 font-light leading-relaxed">
            Our comprehensive analysis combines physiognomy with modern biometrics to provide a 
            detailed roadmap of your potential.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              className={`group flex flex-col justify-between p-8 rounded-[2rem] transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 ${feature.colSpan} ${feature.bgClass}`}
            >
              {/* Decorative Background Patterns */}
              {feature.pattern && feature.bgClass.includes('navy') && (
                  <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-overlay">
                       <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                           <path d="M0 100 C 20 0 50 0 100 100 Z" fill="none" stroke="currentColor" strokeWidth="0.5" />
                           <path d="M0 100 C 30 20 70 20 100 100 Z" fill="none" stroke="currentColor" strokeWidth="0.5" />
                           <path d="M0 100 C 40 40 60 40 100 100 Z" fill="none" stroke="currentColor" strokeWidth="0.5" />
                       </svg>
                  </div>
              )}

              <div className="flex justify-between items-start mb-8 relative z-10">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center backdrop-blur-sm transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 ${feature.iconClass}`}>
                  {feature.icon}
                </div>
                <span className={`text-5xl font-serif font-bold opacity-10 transition-opacity duration-300 group-hover:opacity-20 ${feature.bgClass.includes('navy') ? 'text-white' : 'text-navy-900'}`}>
                    {feature.id}
                </span>
              </div>
              
              <div className="relative z-10">
                  <h3 className={`text-2xl font-bold mb-3 font-serif ${feature.bgClass.includes('navy') ? 'text-white' : 'text-navy-900'}`}>
                    {feature.title}
                  </h3>
                  <p className={`text-base leading-relaxed ${feature.textClass}`}>
                    {feature.description}
                  </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};