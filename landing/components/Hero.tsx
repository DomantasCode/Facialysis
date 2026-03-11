import React from 'react';
import { ArrowRight, Fingerprint, ScanFace, Activity } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] lg:min-h-[85vh] xl:min-h-[88vh] flex items-center bg-[#faf9f6] overflow-hidden pt-20 pb-12 lg:pt-24 lg:pb-20">
      {/* Ambient Background Lights */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-gradient-to-br from-gold-100/40 to-transparent rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-gradient-to-tr from-blue-50 to-transparent rounded-full blur-[100px]" />

        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-multiply" />
        <div className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(#152a45 0.5px, transparent 0.5px)',
            backgroundSize: '24px 24px',
            opacity: 0.03
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">

        {/* Text Content */}
        <div className="lg:col-span-7 space-y-6 lg:space-y-7 animate-fade-in-up order-2 lg:order-1 relative">

          {/* Decorative Line */}
          <div className="w-20 h-1 bg-gradient-to-r from-navy-900 to-gold-500 rounded-full" />

          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif font-medium text-navy-900 leading-[1.05] tracking-tight">
            Decode the Unique Story <br />
            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-navy-800 via-gold-600 to-navy-900 pb-2">Written on Your Face</span>
          </h1>

          <p className="text-base md:text-lg lg:text-xl text-navy-900/70 max-w-xl leading-relaxed font-light">
            Your features are more than just a reflection—they are a biological map of your ancestry, personality, and potential.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white transition-all duration-300 bg-navy-900 rounded-full hover:bg-navy-800 hover:shadow-xl hover:-translate-y-1 overflow-hidden">
              <span className="relative z-10 flex items-center">
                Reveal My Archetype
                <ArrowRight className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-navy-800 to-navy-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          </div>

          <div className="flex items-center gap-4 text-sm text-navy-600/80 pt-2">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className={`w-8 h-8 rounded-full border-2 border-[#faf9f6] bg-navy-${i * 100} flex items-center justify-center text-[10px] text-white overflow-hidden bg-gray-200`}>
                  {/* Placeholder avatars */}
                  <div className="w-full h-full bg-gradient-to-br from-navy-100 to-navy-300" />
                </div>
              ))}
            </div>
            <p>Trusted by 10,000+ users</p>
          </div>
        </div>

        {/* Visual Content */}
        <div className="lg:col-span-5 order-1 lg:order-2 relative perspective-1000 lg:h-[600px] flex items-center justify-center">
          <div className="relative w-full max-w-md aspect-[4/5] rounded-[2.5rem] shadow-2xl shadow-navy-900/10 overflow-hidden transform rotate-y-12 hover:rotate-y-0 transition-transform duration-700 ease-out preserve-3d group border border-white/20">

            {/* Subject Image */}
            <div className="absolute inset-0 bg-navy-900">
              <img
                src="/hero-face.jpg"
                alt="Analysis Subject"
                className="w-full h-full object-cover opacity-90 block"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-transparent opacity-80" />
            </div>

            {/* Glossy Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-white/10 to-transparent z-20 pointer-events-none" />

            {/* Content Container */}
            <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">

              {/* Top Card: Analysis Running */}
              <div className="bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-white/60 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs font-semibold text-navy-600 uppercase tracking-widest">Analysis Active</span>
                  </div>
                  <ScanFace className="w-4 h-4 text-navy-400" />
                </div>
                <div className="h-1.5 w-full bg-navy-50 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-navy-900 to-gold-500 w-[85%] animate-pulse" />
                </div>
              </div>

              {/* Middle Abstract Visualization */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-tr from-navy-600 to-gold-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow" />

              {/* Bottom Cards: Results */}
              <div className="space-y-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                {/* Result 1 */}
                <div className="bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-white/50 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-2.5 bg-navy-50 rounded-xl text-navy-900">
                      <Fingerprint className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-navy-500 font-medium uppercase tracking-wider">Archetype</p>
                      <p className="text-lg font-serif text-navy-900">The Visionary</p>
                    </div>
                  </div>
                  <div className="text-gold-600 font-bold text-sm bg-gold-50 px-2 py-1 rounded-lg">98%</div>
                </div>

                {/* Result 2 */}
                <div className="bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-white/50 flex items-center justify-between ml-4">
                  <div className="flex items-center gap-4">
                    <div className="p-2.5 bg-gold-50 rounded-xl text-gold-600">
                      <Activity className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-navy-500 font-medium uppercase tracking-wider">Vitality</p>
                      <p className="text-lg font-serif text-navy-900">Exceptional</p>
                    </div>
                  </div>
                  <div className="text-green-600 font-bold text-sm bg-green-50 px-2 py-1 rounded-lg">A+</div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};