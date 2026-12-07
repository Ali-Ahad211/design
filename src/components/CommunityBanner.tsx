import React from 'react';
import { ArrowUpRight, Sparkles, ShieldCheck, Zap } from 'lucide-react';
import { HERO_ASSETS } from '../data/artworksData';

interface CommunityBannerProps {
  onJoinClick: () => void;
}

export const CommunityBanner: React.FC<CommunityBannerProps> = ({ onJoinClick }) => {
  return (
    <section className="py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="relative rounded-3xl lg:rounded-[40px] bg-[#18181B] text-white p-8 sm:p-12 lg:p-16 overflow-hidden shadow-2xl border border-white/10">
          
          {/* Subtle Ambient Lime Caustic Background Glow */}
          <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-[#D8FF54]/15 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-stone-700/20 rounded-full blur-[80px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            
            {/* Left Side: Editorial Typography & Actions */}
            <div className="lg:col-span-7 flex flex-col items-start">
              {/* Quiet Pre-header */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-xs font-mono text-stone-300 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D8FF54]" />
                <span>GLOBAL GUILD OF VISIONARIES</span>
              </div>

              {/* Main Banner Heading with Lime Green Accent */}
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-[1.15] tracking-tight text-white max-w-xl text-balance">
                Be part of the{' '}
                <span className="text-[#D8FF54] underline decoration-[#D8FF54]/30 decoration-wavy decoration-1 underline-offset-8">
                  art community
                </span>
              </h2>

              {/* Supporting Text */}
              <p className="mt-5 text-base sm:text-lg text-stone-300 font-light max-w-lg leading-relaxed">
                Join creators and collectors from around the world. Access private drops, curator salons, and gas-free bidding pools.
              </p>

              {/* Perks Checklist */}
              <div className="mt-6 flex flex-wrap gap-4 text-xs text-stone-300">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#D8FF54]" />
                  <span>Curated Authenticity</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-[#D8FF54]" />
                  <span>Instant Secondary Royalties</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#D8FF54]" />
                  <span>VIP Exhibition Invitations</span>
                </span>
              </div>

              {/* White Rounded "Join now" Button */}
              <div className="mt-9">
                <button
                  onClick={onJoinClick}
                  className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-[#121212] font-semibold text-sm hover:bg-[#D8FF54] transition-all duration-300 shadow-xl cursor-pointer active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8FF54]"
                >
                  <span>Join now</span>
                  <div className="w-7 h-7 rounded-full bg-[#121212] text-white flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                    <ArrowUpRight className="w-4 h-4 text-[#D8FF54]" />
                  </div>
                </button>
              </div>
            </div>

            {/* Right Side: Large Transparent Glass-like Flower Artwork */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[380px] aspect-square rounded-3xl overflow-hidden border border-white/15 bg-black/40 shadow-2xl group">
                <img
                  src={HERO_ASSETS.communityGlassBloom}
                  alt="Transparent glass flower artwork with subtle glowing luminous reflections and caustics"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />

                {/* Floating Glass Specifier */}
                <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-md border border-white/10 rounded-xl p-3 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-display font-medium text-white">Prismatic Lotus #01</p>
                    <p className="text-[11px] font-mono text-[#D8FF54]">Refraction Engine 4.0</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-md bg-white/10 font-mono text-[11px] text-white">
                    Collector Club Pass
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
