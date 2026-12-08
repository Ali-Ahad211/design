import React, { useState, useEffect, useRef } from 'react';
import { ThreeCanvasProduct } from './ThreeCanvasProduct';
import { Shield, Compass, Sparkles } from 'lucide-react';

export const BrandManifestoSection: React.FC = () => {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const manifestoHeading = ['WE', 'BUILD', 'ARMOR', 'FOR', 'EVERY', 'WINTER.'];

  return (
    <section
      id="brand-manifesto"
      ref={sectionRef}
      className="relative min-h-screen w-full bg-[#070708] text-white flex flex-col justify-between py-20 px-6 sm:px-10 overflow-hidden border-t border-b border-white/5"
    >
      {/* Background radial lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-white/[0.03] rounded-full blur-[140px] pointer-events-none" />

      {/* Top Editorial Subtext */}
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between text-[10px] font-mono tracking-[0.25em] text-white/40 pb-6 border-b border-white/10">
        <div className="flex items-center gap-2">
          <Shield className="w-3.5 h-3.5 text-white/70" />
          <span>BRAND MANIFESTO // PHILOSOPHY</span>
        </div>
        <div className="hidden sm:block">
          ZERO RESIGNATION TO THE ELEMENTS
        </div>
      </div>

      {/* Main Container: Word-by-word Heading + Floating 3D Puffer Model */}
      <div className="max-w-7xl mx-auto w-full my-auto flex flex-col items-center text-center py-10 relative z-10">
        {/* Large Bold Animated Heading: Word by Word */}
        <h2 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-[-0.04em] uppercase max-w-5xl leading-[1.05] flex flex-wrap justify-center gap-x-3 sm:gap-x-5 gap-y-1 sm:gap-y-2">
          {manifestoHeading.map((word, index) => (
            <span
              key={word}
              style={{
                transitionDelay: `${index * 120}ms`,
              }}
              className={`inline-block transition-all duration-700 ease-out transform ${
                inView
                  ? 'opacity-100 translate-y-0 filter-none'
                  : 'opacity-0 translate-y-8 blur-sm'
              }`}
            >
              {word === 'ARMOR' ? (
                <span className="text-stroke-white text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.25)]">
                  ARMOR
                </span>
              ) : (
                word
              )}
            </span>
          ))}
        </h2>

        {/* Floating 3D Puffer Jacket Underneath */}
        <div className="relative w-full max-w-2xl h-[420px] sm:h-[480px] my-6 flex items-center justify-center">
          <ThreeCanvasProduct
            type="puffer"
            colorHex="#151518"
            autoRotate={true}
            enableInteractivity={true}
            className="w-full h-full"
          />

          {/* Interactive Hint */}
          <div className="absolute bottom-2 font-mono text-[10px] tracking-[0.2em] text-white/40 uppercase bg-black/60 px-4 py-1.5 rounded-full border border-white/10 backdrop-blur-sm pointer-events-none">
            DRAG TO ROTATE 3D THERMAL PUFFER // 360° MESH
          </div>
        </div>
      </div>

      {/* Bottom Editorial Columns (Left & Right Descriptions) */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-8 text-xs font-mono text-white/60 pt-6 border-t border-white/10 relative z-10">
        {/* Left Column */}
        <div className="space-y-2 border-l border-white/20 pl-4">
          <span className="text-[10px] text-white/40 uppercase tracking-widest block">
            01 // SCULPTURAL INTEGRITY
          </span>
          <p className="text-white/80 leading-relaxed font-sans text-sm">
            We reject the passive drape of standard fast-fashion streetwear. Every piece is constructed with internal tensile ribs and volumetric baffles that retain their monolithic posture regardless of climate or velocity.
          </p>
        </div>

        {/* Right Column */}
        <div className="space-y-2 border-l border-white/20 pl-4">
          <span className="text-[10px] text-white/40 uppercase tracking-widest block">
            02 // DEFENSIVE RESILIENCE
          </span>
          <p className="text-white/80 leading-relaxed font-sans text-sm">
            High-density 620 GSM looped cotton fleece, 850-fill white goose down, and Swiss RiRi gunmetal hardware form an impenetrable cocoon against harsh urban winters. Armor built for human survival.
          </p>
        </div>
      </div>
    </section>
  );
};
