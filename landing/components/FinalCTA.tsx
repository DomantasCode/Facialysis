import React from 'react';
import { ArrowRight, CheckCircle2, Lock, FileText, Scan } from 'lucide-react';

export const FinalCTA: React.FC = () => {
  return (
    <section className="py-14 lg:py-16 px-4 bg-[#faf9f6] relative">
      <div className="max-w-5xl mx-auto">
        
        {/* Main Conversion Card */}
        <div className="relative rounded-3xl bg-navy-900 overflow-hidden shadow-2xl shadow-navy-900/25 flex flex-col md:flex-row items-stretch">
          
          {/* Left: The Pitch */}
          <div className="flex-1 p-8 md:p-12 lg:p-16 relative z-10 flex flex-col justify-center text-center md:text-left">
             <div className="inline-flex items-center gap-2 self-center md:self-start px-3 py-1 rounded-full bg-white/10 border border-white/20 text-gold-400 text-[10px] font-bold uppercase tracking-widest mb-6 backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"/>
                Analysis Portal Open
             </div>
             
             <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-medium text-white mb-6 leading-tight">
               Unlock your full <br/>
               <span className="text-gold-400">15-page dossier.</span>
             </h2>
             
             <div className="space-y-3 mb-10 text-gray-300 mx-auto md:mx-0 max-w-sm">
               <div className="flex items-center gap-3">
                 <CheckCircle2 className="w-5 h-5 text-gold-500 flex-shrink-0" />
                 <span className="text-sm md:text-base">Detailed Ancestral Breakdown</span>
               </div>
               <div className="flex items-center gap-3">
                 <CheckCircle2 className="w-5 h-5 text-gold-500 flex-shrink-0" />
                 <span className="text-sm md:text-base">Personality Archetype & Strengths</span>
               </div>
                <div className="flex items-center gap-3">
                 <CheckCircle2 className="w-5 h-5 text-gold-500 flex-shrink-0" />
                 <span className="text-sm md:text-base">Hidden Vitality Markers</span>
               </div>
             </div>

             <div className="flex flex-col gap-4 max-w-xs mx-auto md:mx-0 w-full">
               <a href="/analysis" className="group relative w-full px-8 py-4 bg-gold-500 hover:bg-gold-400 text-navy-900 font-bold rounded-xl shadow-[0_0_20px_rgba(184,134,11,0.3)] hover:shadow-[0_0_30px_rgba(184,134,11,0.5)] transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-3 text-lg">
                 <span>Start Free Analysis</span>
                 <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                 <div className="absolute inset-0 rounded-xl ring-2 ring-white/20 group-hover:ring-white/40 transition-all" />
               </a>
               <p className="text-[11px] text-gray-400 flex items-center justify-center gap-1.5 uppercase tracking-wide font-medium">
                 <Lock className="w-3 h-3" />
                 Secure • Private • No Credit Card
               </p>
             </div>
          </div>

          {/* Right: The Tangible Product (Desktop Only) */}
          <div className="hidden md:block w-[45%] relative bg-navy-800/50 overflow-hidden">
             {/* Background Glow */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-gold-500/20 rounded-full blur-[80px]" />
             
             {/* Abstract Grid */}
             <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:24px_24px]" />

             {/* The "Report" Graphic Construction */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[45%] w-[260px] bg-white rounded-lg shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] rotate-[-6deg] transition-transform duration-700 hover:rotate-0 hover:scale-105 group-hover:shadow-[0_30px_60px_-12px_rgba(0,0,0,0.6)]">
                
                {/* Document Header */}
                <div className="h-14 border-b border-gray-100 flex items-center px-5 justify-between">
                   <div className="flex items-center gap-2">
                       <div className="w-6 h-6 rounded bg-navy-900 text-white flex items-center justify-center font-serif font-bold text-xs">F</div>
                       <div className="h-1.5 w-16 bg-gray-200 rounded-full"></div>
                   </div>
                   <div className="text-[9px] text-gray-400 font-mono">ID: 88392X</div>
                </div>

                {/* Document Body */}
                <div className="p-5 space-y-4">
                   
                   {/* Profile Section */}
                   <div className="flex gap-4 items-center">
                      <div className="w-14 h-14 rounded-full bg-gray-50 border border-gray-100 relative overflow-hidden flex items-center justify-center">
                          <Scan className="w-8 h-8 text-gray-300" />
                      </div>
                      <div className="space-y-2 flex-1">
                         <div className="h-2.5 w-3/4 bg-navy-900/10 rounded-full"></div>
                         <div className="h-2 w-1/2 bg-gray-100 rounded-full"></div>
                      </div>
                   </div>

                   {/* Analysis Bars */}
                   <div className="space-y-3 pt-2">
                      <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-gray-100 rounded-full"></div>
                          <div className="flex-1 h-1.5 bg-gray-50 rounded-full overflow-hidden">
                              <div className="h-full w-[85%] bg-gold-400 rounded-full"></div>
                          </div>
                          <span className="text-[9px] font-bold text-navy-900">85%</span>
                      </div>
                      <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-gray-100 rounded-full"></div>
                          <div className="flex-1 h-1.5 bg-gray-50 rounded-full overflow-hidden">
                              <div className="h-full w-[92%] bg-navy-900 rounded-full"></div>
                          </div>
                          <span className="text-[9px] font-bold text-navy-900">92%</span>
                      </div>
                      <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-gray-100 rounded-full"></div>
                          <div className="flex-1 h-1.5 bg-gray-50 rounded-full overflow-hidden">
                              <div className="h-full w-[78%] bg-blue-400 rounded-full"></div>
                          </div>
                          <span className="text-[9px] font-bold text-navy-900">78%</span>
                      </div>
                   </div>

                   {/* Text blocks */}
                   <div className="space-y-1.5 pt-2">
                      <div className="h-1.5 w-full bg-gray-100 rounded-full"></div>
                      <div className="h-1.5 w-full bg-gray-100 rounded-full"></div>
                      <div className="h-1.5 w-2/3 bg-gray-100 rounded-full"></div>
                   </div>
                </div>
                
                {/* Verified Stamp */}
                <div className="absolute bottom-6 right-6 w-16 h-16 border-2 border-gold-500 rounded-full flex items-center justify-center text-gold-600 font-bold text-[8px] uppercase tracking-widest rotate-[-15deg] opacity-70 mix-blend-multiply bg-white/50 backdrop-blur-sm">
                   Verified
                </div>
             </div>

             {/* Back Sheet Stack */}
             <div className="absolute top-1/2 left-1/2 -translate-x-[45%] -translate-y-[48%] w-[260px] h-[320px] bg-white/90 rounded-lg shadow-lg rotate-[3deg] -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};