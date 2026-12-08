import React, { useState } from 'react';
import { Product } from '../types';
import { Heart, ArrowUpRight, ShoppingBag, Eye } from 'lucide-react';

interface FeaturedCollectionSectionProps {
  products: Product[];
  wishlistIds: string[];
  onToggleWishlist: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const FeaturedCollectionSection: React.FC<FeaturedCollectionSectionProps> = ({
  products,
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
  onAddToCart,
}) => {
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'Hoodie' | 'Puffer Jacket' | 'Technical Outerwear'>('ALL');
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  const filteredProducts = activeFilter === 'ALL'
    ? products
    : products.filter((p) => p.category === activeFilter);

  return (
    <section id="featured-collection" className="relative py-28 px-4 sm:px-8 bg-[#0A0A0B] border-b border-white/10">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div className="space-y-3">
            <span className="text-[11px] font-mono tracking-[0.25em] text-white/50 uppercase block">
              SEASONAL DROP // LIMITED QUANTITIES
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight text-white uppercase">
              DROP 01: SHOP THE ARMOR
            </h2>
          </div>

          {/* Category Filter Controls */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white/[0.04] border border-white/10 rounded-sm">
            {(['ALL', 'Hoodie', 'Puffer Jacket', 'Technical Outerwear'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-3.5 py-1.5 text-xs font-mono uppercase rounded-xs transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  activeFilter === cat
                    ? 'bg-white text-black font-bold shadow-sm'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {cat === 'ALL' ? 'ALL PIECES' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* 3-Column Luxury Product Grid with 3D Tilt and Alternative Image Swap */}
        <div id="drop-01" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => {
            const isWishlisted = wishlistIds.includes(product.id);
            const isHovered = hoveredCardId === product.id;

            return (
              <div
                key={product.id}
                onMouseEnter={() => setHoveredCardId(product.id)}
                onMouseLeave={() => setHoveredCardId(null)}
                className="group relative bg-[#121214] border border-white/10 hover:border-white/30 transition-all duration-500 flex flex-col justify-between overflow-hidden shadow-xl"
                style={{
                  transform: isHovered ? 'translateY(-4px)' : 'none',
                }}
              >
                {/* Top Card Info Bar */}
                <div className="p-5 flex items-center justify-between border-b border-white/5 z-10 bg-[#121214]">
                  <span className="text-[10px] font-mono tracking-widest text-white/50 uppercase">
                    {product.dropCode}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(product);
                    }}
                    aria-label="Wishlist toggle"
                    className="p-1.5 text-white/60 hover:text-white hover:scale-110 active:scale-90 transition-all cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 transition-colors ${
                        isWishlisted ? 'fill-white text-white' : 'stroke-[1.75]'
                      }`}
                    />
                  </button>
                </div>

                {/* Primary Card Image Area with Alternate View Swap on Hover */}
                <div
                  onClick={() => onSelectProduct(product)}
                  className="relative aspect-[3/4] w-full overflow-hidden bg-[#0A0A0B] cursor-pointer"
                >
                  {/* Primary Image */}
                  <img
                    src={product.images.primary}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className={`absolute inset-0 w-full h-full object-cover grayscale contrast-105 transition-all duration-700 ${
                      isHovered ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
                    }`}
                  />

                  {/* Secondary Image (Alternate View revealed on hover) */}
                  <img
                    src={product.images.secondary}
                    alt={`${product.name} detail view`}
                    referrerPolicy="no-referrer"
                    className={`absolute inset-0 w-full h-full object-cover grayscale contrast-110 transition-all duration-700 ${
                      isHovered ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
                    }`}
                  />

                  {/* Dark Vignette Scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                  {/* Hover Floating Action Center */}
                  <div
                    className={`absolute inset-0 flex items-center justify-center gap-3 transition-all duration-300 pointer-events-none ${
                      isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
                  >
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectProduct(product);
                      }}
                      className="pointer-events-auto px-4 py-2 bg-white text-black text-xs font-mono font-bold tracking-wider uppercase flex items-center gap-1.5 shadow-xl hover:bg-neutral-200 transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      VIEW PRODUCT
                    </button>
                  </div>

                  {/* Badges */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono pointer-events-none">
                    <span className="bg-black/70 backdrop-blur-md px-2.5 py-1 text-white/80 border border-white/10 text-[10px]">
                      {product.specs.fabricWeight}
                    </span>
                    <span className="bg-white text-black font-bold px-2 py-0.5 text-[11px] tabular-nums">
                      ${product.price} USD
                    </span>
                  </div>
                </div>

                {/* Card Meta & Bottom Purchase Action */}
                <div className="p-5 space-y-4 bg-[#121214] border-t border-white/5">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[10px] font-mono tracking-wider text-white/50 uppercase">
                        {product.category}
                      </span>
                      <span className="text-[10px] font-mono text-white/40">
                        {product.specs.origin}
                      </span>
                    </div>
                    <h3
                      onClick={() => onSelectProduct(product)}
                      className="font-display text-lg font-bold text-white hover:text-white/80 transition-colors cursor-pointer truncate"
                    >
                      {product.name}
                    </h3>
                  </div>

                  {/* Action Buttons: Add to Cart and Quick Spec View */}
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={() => onAddToCart(product)}
                      className="flex-1 py-2.5 px-4 bg-white/10 hover:bg-white text-white hover:text-black font-mono text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer border border-white/10"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>ADD TO BAG</span>
                    </button>
                    <button
                      onClick={() => onSelectProduct(product)}
                      aria-label="View specs"
                      className="p-2.5 bg-white/5 hover:bg-white/20 text-white/70 hover:text-white transition-colors cursor-pointer border border-white/10"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
