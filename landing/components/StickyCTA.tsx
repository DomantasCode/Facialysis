import React from 'react';

interface StickyCTAProps {
  isVisible: boolean;
}

export const StickyCTA: React.FC<StickyCTAProps> = ({ isVisible }) => {
  return (
    <div 
      className={`fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 p-4 shadow-2xl transform transition-transform duration-300 z-40 ${
        isVisible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="hidden sm:block">
          <p className="font-serif font-bold text-navy-900 text-lg">Ready to discover your true self?</p>
          <p className="text-sm text-gray-500">Join 12,000+ others in uncovering their archetype.</p>
        </div>
        <a href="/analysis" className="group relative w-full sm:w-auto px-8 py-3 bg-navy-900 text-white rounded-full font-bold shadow-lg overflow-hidden transition-all hover:shadow-xl inline-block text-center">
          <span className="relative z-10 transition-colors duration-500 group-hover:text-navy-900">Start Free Analysis</span>
          {/* Wave Animation Layer */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0 bg-gold-400 rounded-full group-hover:w-[500px] group-hover:h-[500px] transition-all duration-700 ease-out z-0"></div>
        </a>
      </div>
    </div>
  );
};