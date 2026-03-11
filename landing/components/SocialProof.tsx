import React from 'react';
import { Users, Star, ScanFace, Brain } from 'lucide-react';

export const SocialProof: React.FC = () => {
  return (
    <section className="bg-navy-900 py-10 border-y border-white/5 relative overflow-hidden">
      {/* Background Micro-grid */}
      <div className="absolute inset-0 opacity-[0.03]" 
           style={{ 
             backgroundImage: 'linear-gradient(#d4af37 1px, transparent 1px), linear-gradient(90deg, #d4af37 1px, transparent 1px)', 
             backgroundSize: '40px 40px' 
           }} 
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:divide-x lg:divide-white/10">
          
          {/* Stat 1: Users (Social Proof) */}
          <div className="flex flex-col items-center justify-center text-center group">
            <div className="flex items-center gap-2 mb-2 text-gold-400 opacity-80 group-hover:opacity-100 transition-opacity">
               <Users className="w-5 h-5" />
               <span className="text-xs font-bold tracking-widest uppercase">Community</span>
            </div>
            <div className="text-3xl md:text-4xl font-serif font-medium text-white">12k+</div>
            <div className="text-xs text-gray-400 mt-1">Analyses Completed</div>
          </div>

          {/* Stat 2: Rating (Satisfaction) */}
          <div className="flex flex-col items-center justify-center text-center group">
             <div className="flex items-center gap-2 mb-2 text-gold-400 opacity-80 group-hover:opacity-100 transition-opacity">
               <Star className="w-5 h-5" />
               <span className="text-xs font-bold tracking-widest uppercase">Rating</span>
            </div>
            <div className="text-3xl md:text-4xl font-serif font-medium text-white">4.9/5</div>
            <div className="text-xs text-gray-400 mt-1">From Verified Users</div>
          </div>

          {/* Stat 3: Accuracy (Competence) */}
          <div className="flex flex-col items-center justify-center text-center group relative">
             <div className="flex items-center gap-2 mb-2 text-blue-300 opacity-80 group-hover:opacity-100 transition-opacity">
               <ScanFace className="w-5 h-5" />
               <span className="text-xs font-bold tracking-widest uppercase text-blue-200">Precision</span>
            </div>
            <div className="text-3xl md:text-4xl font-serif font-medium text-white relative inline-block">
                98.2%
                <span className="absolute -top-1 -right-3 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
            </div>
            <div className="text-xs text-gray-400 mt-1">Biometric Match Rate</div>
          </div>

          {/* Stat 4: AI (Technology) - Replaces Privacy */}
          <div className="flex flex-col items-center justify-center text-center group">
             <div className="flex items-center gap-2 mb-2 text-gold-400 opacity-80 group-hover:opacity-100 transition-opacity">
               <Brain className="w-5 h-5" />
               <span className="text-xs font-bold tracking-widest uppercase">AI Engine</span>
            </div>
            <div className="text-3xl md:text-4xl font-serif font-medium text-white">Neural v4</div>
            <div className="text-xs text-gray-400 mt-1">Deep Learning Core</div>
          </div>

        </div>
      </div>
    </section>
  );
};