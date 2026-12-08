import React from 'react';
import { ArrowRight, Compass, Shield } from 'lucide-react';

export const BrandStorySection: React.FC = () => {
  return (
    <section id="brand-story" className="relative py-28 px-4 sm:px-8 bg-[#0A0A0B] border-b border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Tag */}
        <div className="flex items-center justify-between border-b border-white/10 pb-6 text-[10px] font-mono tracking-[0.25em] text-white/50 uppercase">
          <span>THE PHILOSOPHY // UNBORDERED MANIFEST</span>
          <span className="hidden sm:inline">STRUCTURAL REBELLION</span>
        </div>

        {/* 2-Column Editorial Story Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Oversized Typography & Core Message */}
          <div className="lg:col-span-7 space-y-8">
            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-black text-white uppercase tracking-tight leading-[1.05]">
              BEYOND ORDINARY STREETWEAR.
            </h2>

            {/* Core User Quote */}
            <blockquote className="border-l-2 border-white pl-6 py-2">
              <p className="text-lg sm:text-2xl font-light text-white/90 leading-relaxed font-sans">
                "We turn oversized silhouettes into structured statements that never repeat the same shape twice. Every piece starts with a raw concept before the fabric and cut are crafted to stand apart from generic streetwear."
              </p>
            </blockquote>

            <div className="space-y-4 text-sm font-sans text-white/60 leading-relaxed max-w-xl">
              <p>
                In an era of mass-replicated graphics and disposable cotton blends, UNBORDERED exists as an architectural antidote. We design clothing not as decorative branding, but as physical armor engineered for the brutalist winter landscape.
              </p>
              <p>
                From custom-milled 620 GSM loopback fleece in Kojima to laser-welded ballistic ripstop in Milan, each pattern is drafted to create dramatic volumetric negative space that retains its monolithic posture in motion.
              </p>
            </div>

            {/* Architectural Data Strip */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 text-xs font-mono">
              <div>
                <span className="text-white/40 block">FOUNDED</span>
                <span className="text-white font-bold text-lg">2026</span>
              </div>
              <div>
                <span className="text-white/40 block">FABRIC MASS</span>
                <span className="text-white font-bold text-lg">620+ GSM</span>
              </div>
              <div>
                <span className="text-white/40 block">DOWN FILL</span>
                <span className="text-white font-bold text-lg">850 FP</span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Duo Photography with Frame Border */}
          <div className="lg:col-span-5 relative group">
            <div className="relative aspect-[4/5] rounded-xs overflow-hidden border border-white/20 shadow-2xl shadow-black/80">
              <img
                src="/src/assets/images/editorial_brand_story_duo_1796729106827.jpg"
                alt="UNBORDERED Models in brutalist architecture"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale contrast-115 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />

              {/* Corner Watermark */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[10px] font-mono text-white/70 bg-black/60 backdrop-blur-md px-3 py-1.5 border border-white/10">
                <span>KYOTO // MILAN COOPERATIVE</span>
                <span>PLATE 09</span>
              </div>
            </div>

            {/* Accent floating technical badge */}
            <div className="absolute -top-4 -left-4 bg-[#121214] border border-white/20 p-3 hidden sm:block shadow-xl">
              <span className="font-mono text-[9px] tracking-widest text-white/50 block">SPECIFICATION</span>
              <span className="font-display font-bold text-xs text-white">REINFORCED SEAMS</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
