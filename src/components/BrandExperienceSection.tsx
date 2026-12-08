import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, Compass, Crosshair, Shield } from 'lucide-react';

interface BrandExperienceSectionProps {
  onExploreCollection: () => void;
}

export const BrandExperienceSection: React.FC<BrandExperienceSectionProps> = ({
  onExploreCollection,
}) => {
  const [scrollYProgress, setScrollYProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const progress = Math.max(0, Math.min(1, (windowHeight - rect.top) / (windowHeight + rect.height)));
      setScrollYProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[90vh] w-full bg-[#070708] text-white flex flex-col justify-center items-center px-4 sm:px-8 py-28 overflow-hidden border-b border-white/10"
    >
      {/* Background Cinematic Editorial Image with Parallax & Scale */}
      <div className="absolute inset-0 z-0 overflow-hidden opacity-30">
        <img
          src="/src/assets/images/lookbook_editorial_motion_1796729106208.jpg"
          alt="Cinematic Streetwear Model"
          referrerPolicy="no-referrer"
          style={{
            transform: `scale(${1 + scrollYProgress * 0.15}) translateY(${scrollYProgress * -30}px)`,
          }}
          className="w-full h-full object-cover grayscale contrast-125 transition-transform duration-300 ease-out"
        />
        <div className="absolute inset-0 bg-radial from-transparent via-[#070708]/70 to-[#070708]" />
      </div>

      {/* Animated Graphic Reticle Coordinates */}
      <div className="absolute top-12 left-12 hidden lg:flex items-center gap-3 text-[10px] font-mono text-white/40">
        <Crosshair className="w-4 h-4 animate-spin [animation-duration:12s]" />
        <span>RADIAL GRID // 52.5200° N, 13.4050° E</span>
      </div>

      <div className="absolute bottom-12 right-12 hidden lg:flex items-center gap-3 text-[10px] font-mono text-white/40">
        <Shield className="w-4 h-4" />
        <span>STRUCTURAL SHIELD COEFFICIENT 1.00</span>
      </div>

      {/* Main Foreground Typography & CTA */}
      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8 flex flex-col items-center">
        <span className="text-[11px] font-mono tracking-[0.3em] text-white/50 uppercase block">
          CUSTOM CONFIGURATION // ARMOR SPECIFICATION
        </span>

        <h2 className="font-display text-4xl sm:text-7xl md:text-8xl font-black uppercase tracking-tight text-white leading-none">
          DEFINE YOUR OWN ARMOR.
        </h2>

        <p className="text-sm sm:text-base font-sans text-white/70 max-w-xl leading-relaxed">
          Step outside conventional proportions. Enter the world of architectural outerwear crafted to shield you from sub-zero urban environments.
        </p>

        {/* Primary CTA */}
        <div className="pt-4">
          <button
            onClick={onExploreCollection}
            className="group px-8 py-4 bg-white hover:bg-neutral-200 text-black font-display font-bold text-xs uppercase tracking-[0.2em] transition-all flex items-center gap-3 cursor-pointer shadow-2xl shadow-white/10 active:scale-95"
          >
            <span>EXPLORE THE COLLECTION</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </button>
        </div>
      </div>
    </section>
  );
};
