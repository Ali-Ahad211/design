import React from 'react';
import { ArrowUpRight, Sparkles, Users } from 'lucide-react';
import { HERO_ASSETS } from '../data/artworksData';

interface HeroSectionProps {
  onExploreClick: () => void;
  onArtistsClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreClick,
  onArtistsClick,
}) => {
  return (
    <section id="hero" className="relative pt-6 pb-20 lg:pt-12 lg:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-6 flex flex-col items-start z-10">
            {/* Curated quiet label */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EFEAE2] border border-[#E3DDD4] mb-6">
              <span className="w-2 h-2 rounded-full bg-[#121212]" />
              <span className="text-xs font-semibold tracking-wider uppercase text-[#121212]">
                Curated Digital Gallery · 2026 Season
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-[#121212] text-balance">
              Discover <br />
              <span className="italic font-normal font-serif text-[#121212]/90">Digital</span> Art
            </h1>

            {/* Supporting Tagline */}
            <p className="mt-6 text-xl sm:text-2xl font-light text-[#52525B] max-w-lg leading-relaxed">
              Collect. Support. Be inspired.
            </p>

            <p className="mt-2 text-sm text-[#71717A] max-w-md leading-relaxed">
              A curated marketplace for transcendent digital originals, sculptural 3D objects, and visionary generative creators.
            </p>

            {/* CTA Action Bar */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                onClick={onExploreClick}
                className="group inline-flex items-center gap-3 pl-6 pr-2 py-2.5 rounded-full bg-[#121212] text-white font-medium text-sm hover:bg-black transition-all shadow-md hover:shadow-lg cursor-pointer active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#121212]"
              >
                <span>Explore Collection</span>
                <span className="w-9 h-9 rounded-full bg-white text-[#121212] group-hover:bg-[#D8FF54] flex items-center justify-center transition-colors">
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </button>

              <button
                onClick={onArtistsClick}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#D5CFCA] text-[#121212] font-medium text-sm hover:bg-[#EFEAE2] hover:border-[#121212] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#121212]"
              >
                <span>Meet Featured Artists</span>
              </button>
            </div>

            {/* Key Proof Metrics Ribbon */}
            <div className="mt-14 pt-8 border-t border-[#E7E2DA] w-full grid grid-cols-3 gap-6 text-left">
              <div>
                <p className="font-display font-bold text-2xl lg:text-3xl text-[#121212] tabular-nums">
                  $48M+
                </p>
                <p className="text-xs text-[#71717A] mt-1 font-medium">Art Volume Traded</p>
              </div>
              <div>
                <p className="font-display font-bold text-2xl lg:text-3xl text-[#121212] tabular-nums">
                  12.4K
                </p>
                <p className="text-xs text-[#71717A] mt-1 font-medium">Curated Artworks</p>
              </div>
              <div>
                <p className="font-display font-bold text-2xl lg:text-3xl text-[#121212] tabular-nums">
                  0.5%
                </p>
                <p className="text-xs text-[#71717A] mt-1 font-medium">Minimal Creator Fee</p>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Hero Image & Floating Badge */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[520px] aspect-[3/4] rounded-3xl lg:rounded-[36px] overflow-hidden shadow-2xl bg-[#EFEAE2] border border-[#E7E2DA]/80 group">
              {/* Fallback pattern */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#EFEAE2] via-[#F8F5F1] to-[#E7E2DA] -z-10" />

              {/* High-res Editorial Image */}
              <img
                src={HERO_ASSETS.heroWoman}
                alt="Editorial fine art portrait of an elegant woman surrounded by oversized sculptural white flowers in a high-fashion art gallery"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                referrerPolicy="no-referrer"
              />

              {/* Subtle ambient lighting vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

              {/* Floating Badge: "250K+ Active Collectors" */}
              <div className="absolute bottom-6 left-6 right-6 sm:right-auto bg-[#F8F5F1]/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-[#E7E2DA] flex items-center gap-4 transition-transform hover:-translate-y-1">
                {/* Layered avatar circles */}
                <div className="flex -space-x-2 shrink-0">
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-[#121212] text-[#D8FF54] font-display font-bold text-xs flex items-center justify-center shadow-sm">
                    AN
                  </div>
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-[#27272A] text-white font-display font-bold text-xs flex items-center justify-center shadow-sm">
                    LR
                  </div>
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-[#3F3F46] text-[#D8FF54] font-display font-bold text-xs flex items-center justify-center shadow-sm">
                    PD
                  </div>
                </div>

                <div className="pr-2">
                  <div className="flex items-center gap-1.5">
                    <span className="font-display font-bold text-base text-[#121212] tabular-nums">
                      250K+
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#121212]" />
                    <span className="text-xs font-semibold text-[#121212]">Verified</span>
                  </div>
                  <p className="text-xs text-[#71717A] font-medium">
                    Active Global Collectors
                  </p>
                </div>
              </div>

              {/* Editorial museum tag */}
              <div className="absolute top-6 right-6 bg-[#121212]/80 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-[11px] font-mono tracking-wider">
                ORIGINAL EXHIBIT
              </div>
            </div>

            {/* Decorative subtle ambient lime glow behind the card */}
            <div className="absolute -bottom-10 -right-10 w-72 h-72 rounded-full bg-[#D8FF54]/20 blur-3xl pointer-events-none -z-10" />
          </div>

        </div>
      </div>
    </section>
  );
};
