import React from 'react';
import { Camera, FileText, Sparkles } from 'lucide-react';

const steps = [
  {
    id: 1,
    title: "Brief Profile",
    desc: "Answer 7 key lifestyle questions to calibrate our model.",
    icon: <FileText className="w-6 h-6 text-navy-900" />
  },
  {
    id: 2,
    title: "Face Scan",
    desc: "Upload a selfie. Our AI maps 68 micro-landmarks.",
    icon: <Camera className="w-6 h-6 text-navy-900" />
  },
  {
    id: 3,
    title: "Reveal Archetype",
    desc: "Receive your comprehensive 15-page dossier instantly.",
    icon: <Sparkles className="w-6 h-6 text-navy-900" />
  }
];

export const HowItWorks: React.FC = () => {
  return (
    <section className="py-16 lg:py-20 bg-[#faf9f6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 lg:mb-16 gap-6">
          <div className="max-w-2xl text-center md:text-left mx-auto md:mx-0">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif font-medium text-navy-900 mb-4 md:mb-6">
              Sophisticated Science, <br />
              <span className="text-gold-500 italic">Simple Process</span>
            </h2>
            <p className="text-gray-500 text-base md:text-lg font-light">
              We've distilled complex ancestral science into a seamless, 3-step digital experience.
            </p>
          </div>
          <div className="hidden md:block pb-2">
             <button className="text-navy-900 border-b border-navy-900 pb-1 font-medium hover:text-gold-600 hover:border-gold-600 transition-colors">
                Read about our Methodology
             </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 md:gap-12 relative">
          {/* Desktop Connecting Line */}
          <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-gray-300 to-transparent border-t border-dashed border-gray-300" />

          {steps.map((step, index) => (
            <div key={step.id} className="relative z-10 flex flex-col items-center text-center group">
              {/* Mobile Vertical Line (before each step except first) */}
              {index > 0 && (
                <div className="md:hidden w-0.5 h-12 bg-gradient-to-b from-gray-300 to-transparent mb-4" />
              )}

              <div className="relative w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-white border border-gray-100 shadow-lg flex items-center justify-center mb-4 md:mb-8 group-hover:scale-110 group-hover:border-gold-400 transition-all duration-300">
                {step.icon}
                <div className="absolute -top-2 -right-2 md:-top-3 md:-right-3 w-7 h-7 md:w-8 md:h-8 rounded-full bg-navy-900 text-white flex items-center justify-center font-serif text-xs md:text-sm border-4 border-[#faf9f6]">
                  {step.id}
                </div>
              </div>
              <h3 className="text-lg md:text-xl font-bold text-navy-900 mb-2 md:mb-3">{step.title}</h3>
              <p className="text-sm md:text-base text-gray-500 leading-relaxed max-w-xs px-4">{step.desc}</p>

              {/* Mobile Vertical Line (after each step except last) */}
              {index < steps.length - 1 && (
                <div className="md:hidden w-0.5 h-12 bg-gradient-to-b from-transparent to-gray-300 mt-4" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};