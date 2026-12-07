import React from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { CollectionItem } from '../types';
import { HERO_ASSETS } from '../data/artworksData';

interface TrendingCollectionsSectionProps {
  collections: CollectionItem[];
  selectedCategory: string;
  onSelectCategory: (categoryName: string) => void;
  onBrowseAll: () => void;
}

export const TrendingCollectionsSection: React.FC<TrendingCollectionsSectionProps> = ({
  collections,
  selectedCategory,
  onSelectCategory,
  onBrowseAll,
}) => {
  return (
    <section id="collections" className="py-20 lg:py-28 bg-[#F3EFE9] border-t border-b border-[#E7E2DA]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Classical Greek Marble Sculpture with Lime Green Background */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[3/4] w-full max-w-[460px] mx-auto rounded-3xl lg:rounded-[36px] overflow-hidden shadow-2xl border border-[#D8FF54]/40 bg-[#D8FF54]/20 group">
              
              {/* Subtle artistic circular line decorations overlay */}
              <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center opacity-40 group-hover:opacity-60 transition-opacity">
                <svg className="w-full h-full" viewBox="0 0 400 500" fill="none">
                  <circle cx="200" cy="220" r="140" stroke="#121212" strokeWidth="0.8" strokeDasharray="4 4" />
                  <circle cx="200" cy="220" r="170" stroke="#121212" strokeWidth="0.5" />
                  <ellipse cx="200" cy="220" rx="190" ry="110" stroke="#121212" strokeWidth="0.5" transform="rotate(-15 200 220)" />
                  <line x1="40" y1="220" x2="360" y2="220" stroke="#121212" strokeWidth="0.4" />
                </svg>
              </div>

              {/* The high-res Greek bust on lime green image */}
              <img
                src={HERO_ASSETS.trendingGreekLime}
                alt="Classical Greek marble sculpture bust against a bright lime-green background"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                referrerPolicy="no-referrer"
              />

              {/* Small artistic editorial tag at the base */}
              <div className="absolute bottom-5 left-5 right-5 z-20 bg-[#121212]/90 backdrop-blur-md rounded-2xl p-4 text-white flex items-center justify-between border border-white/10">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#D8FF54]">
                    Curated Spotlight
                  </p>
                  <p className="font-display font-bold text-sm text-white">
                    Hellenic Futurism Vol. II
                  </p>
                </div>
                <span className="text-xs font-mono text-stone-300">
                  Floor 2.4 ETH
                </span>
              </div>
            </div>
          </div>

          {/* Center Column: Text & Editorial Header */}
          <div className="lg:col-span-3 flex flex-col items-start">
            <span className="text-xs font-bold tracking-widest text-[#71717A] uppercase mb-3">
              TRENDING COLLECTIONS
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-4xl text-[#121212] tracking-tight leading-tight">
              Explore popular styles
            </h2>
            <p className="mt-4 text-sm text-[#52525B] leading-relaxed">
              From timeless classics to cutting-edge creations. Discover how diverse aesthetics reshape digital frontiers.
            </p>

            <button
              onClick={onBrowseAll}
              className="mt-8 inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-[#121212] text-[#121212] text-sm font-semibold hover:bg-[#121212] hover:text-white transition-all cursor-pointer group active:scale-95"
            >
              <span>Browse Collections</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Right Column: Vertical Collection List */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {collections.map((item) => {
              const isSelected = selectedCategory === item.name;
              return (
                <div
                  key={item.id}
                  onClick={() => onSelectCategory(item.name)}
                  className={`group p-4 rounded-2xl transition-all duration-300 cursor-pointer flex items-center justify-between border ${
                    isSelected
                      ? 'bg-[#121212] text-white border-[#121212] shadow-lg'
                      : 'bg-[#F8F5F1] text-[#121212] border-[#E7E2DA] hover:border-[#121212] hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    {/* Small Circular Thumbnail */}
                    <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 border border-black/10">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform group-hover:scale-115"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Collection Name & Items count */}
                    <div>
                      <h4 className={`font-display font-bold text-base transition-colors ${
                        isSelected ? 'text-white' : 'text-[#121212] group-hover:text-black'
                      }`}>
                        {item.name}
                      </h4>
                      <p className={`text-xs font-mono ${
                        isSelected ? 'text-stone-400' : 'text-[#71717A]'
                      }`}>
                        {item.itemsCount} · Floor {item.floorEth} ETH
                      </p>
                    </div>
                  </div>

                  {/* Arrow Icon */}
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                    isSelected
                      ? 'bg-[#D8FF54] text-[#121212]'
                      : 'bg-[#EFEAE2] text-[#121212] group-hover:bg-[#121212] group-hover:text-white'
                  }`}>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};
