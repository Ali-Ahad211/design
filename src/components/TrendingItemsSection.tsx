import React from 'react';
import { Heart, ArrowUpRight, Sparkles } from 'lucide-react';
import { Artwork } from '../types';

interface TrendingItemsSectionProps {
  artworks: Artwork[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  onToggleLike: (artworkId: string, e: React.MouseEvent) => void;
  onSelectArtwork: (artwork: Artwork) => void;
  onQuickBid: (artwork: Artwork, e: React.MouseEvent) => void;
}

export const TrendingItemsSection: React.FC<TrendingItemsSectionProps> = ({
  artworks,
  selectedCategory,
  onSelectCategory,
  onToggleLike,
  onSelectArtwork,
  onQuickBid,
}) => {
  const categories = ['All', '3D Art', 'Abstract', 'Botanical', 'Sculpture'];

  const filteredArtworks = selectedCategory === 'All'
    ? artworks
    : artworks.filter((art) => art.category.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <section id="explore" className="py-20 lg:py-28 border-t border-[#E7E2DA]/80">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-xs font-semibold tracking-widest text-[#71717A] uppercase block mb-3">
              LIVE AUCTIONS & PRIMARY DROPS
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#121212] tracking-tight">
              Hot right now
            </h2>
          </div>

          {/* Interactive Category Segmented Controls */}
          <div className="flex items-center gap-1.5 p-1 bg-[#EFEAE2] rounded-full border border-[#E7E2DA] overflow-x-auto max-w-full">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => onSelectCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer focus:outline-none ${
                    active
                      ? 'bg-[#121212] text-white shadow-sm'
                      : 'text-[#52525B] hover:text-[#121212]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4 Premium Artwork Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {filteredArtworks.map((artwork) => (
            <div
              key={artwork.id}
              onClick={() => onSelectArtwork(artwork)}
              className="group bg-[#F8F5F1] rounded-3xl p-3.5 border border-[#E7E2DA] hover:border-[#121212] shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 cursor-pointer flex flex-col"
            >
              {/* Artwork Media Frame */}
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-[#EAE4DC]">
                {/* Fallback styling */}
                <div className="absolute inset-0 bg-stone-200 animate-pulse -z-10" />

                <img
                  src={artwork.image}
                  alt={artwork.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
                  referrerPolicy="no-referrer"
                />

                {/* Subtle vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Top-Right Favorite / Heart Button */}
                <button
                  onClick={(e) => onToggleLike(artwork.id, e)}
                  aria-label={artwork.isLiked ? 'Unlike artwork' : 'Like artwork'}
                  className={`absolute top-3.5 right-3.5 w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center transition-all duration-200 cursor-pointer shadow-sm z-10 ${
                    artwork.isLiked
                      ? 'bg-rose-500 text-white scale-110'
                      : 'bg-white/85 text-[#121212] hover:bg-white hover:scale-105'
                  }`}
                >
                  <Heart
                    className={`w-4 h-4 transition-transform ${
                      artwork.isLiked ? 'fill-current' : ''
                    }`}
                  />
                </button>

                {/* Edition Tag Top-Left */}
                <div className="absolute top-3.5 left-3.5 bg-black/60 backdrop-blur-md text-white text-[10px] font-mono tracking-wider px-2.5 py-1 rounded-md">
                  {artwork.edition}
                </div>

                {/* Quick Bid Button on Hover */}
                <div className="absolute bottom-3 left-3 right-3 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 flex items-center gap-2">
                  <button
                    onClick={(e) => onQuickBid(artwork, e)}
                    className="w-full py-2.5 rounded-xl bg-white text-[#121212] font-semibold text-xs hover:bg-[#D8FF54] transition-colors shadow-lg flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                  >
                    <span>Place Bid</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Card Meta & Details */}
              <div className="pt-4 pb-2 px-1 flex-1 flex flex-col justify-between">
                <div>
                  {/* Artist Avatar & Name */}
                  <div className="flex items-center gap-2 mb-2">
                    <img
                      src={artwork.artistAvatar}
                      alt={artwork.artist}
                      className="w-5 h-5 rounded-full object-cover border border-[#E7E2DA]"
                    />
                    <span className="text-xs text-[#71717A] font-medium group-hover:text-[#121212] transition-colors">
                      {artwork.artist}
                    </span>
                    <span className="text-stone-300">·</span>
                    <span className="text-[11px] font-mono text-[#71717A]">
                      {artwork.category}
                    </span>
                  </div>

                  {/* Artwork Title */}
                  <h3 className="font-display font-bold text-lg text-[#121212] group-hover:text-black transition-colors line-clamp-1">
                    {artwork.title}
                  </h3>
                </div>

                {/* Price Row */}
                <div className="mt-4 pt-3 border-t border-[#EAE4DC] flex items-end justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-wider text-[#71717A] block">
                      Current Price
                    </span>
                    <p className="font-display font-extrabold text-base text-[#121212] tabular-nums flex items-baseline gap-1">
                      <span>{artwork.priceEth} ETH</span>
                      <span className="text-[11px] text-[#71717A] font-normal font-sans">
                        (${(artwork.priceEth * 3300).toLocaleString()})
                      </span>
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-[#71717A] block">
                      Likes
                    </span>
                    <span className="text-xs font-mono font-medium text-[#121212] tabular-nums">
                      {artwork.likes.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Empty state if category has no items */}
        {filteredArtworks.length === 0 && (
          <div className="text-center py-16 bg-[#EFEAE2] rounded-3xl border border-[#E7E2DA]">
            <p className="font-display font-bold text-lg text-[#121212]">No artworks in this collection yet</p>
            <p className="text-xs text-[#71717A] mt-1">Check back soon for new curated drops.</p>
            <button
              onClick={() => onSelectCategory('All')}
              className="mt-4 px-5 py-2 rounded-full bg-[#121212] text-white text-xs font-medium cursor-pointer"
            >
              View All Artworks
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
