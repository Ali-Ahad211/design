import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { ChevronLeft, ChevronRight, Heart, ShoppingBag, Eye, Sparkles } from 'lucide-react';

interface NewArrivalsSectionProps {
  products: Product[];
  wishlistIds: string[];
  onToggleWishlist: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const NewArrivalsSection: React.FC<NewArrivalsSectionProps> = ({
  products,
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
  onAddToCart,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Autoplay carousel every 4.2 seconds
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % products.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [isPaused, products.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? products.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % products.length);
  };

  return (
    <section
      id="new-arrivals"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative py-28 px-4 sm:px-8 bg-[#0A0A0B] border-b border-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header with Carousel Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div className="space-y-3">
            <span className="text-[11px] font-mono tracking-[0.25em] text-white/50 uppercase block">
              FRESH SPECIMENS // AUTUMN/WINTER
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white uppercase">
              NEW ARRIVALS
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-white/40 mr-2">
              0{currentIndex + 1} / 0{products.length}
            </span>
            <button
              onClick={handlePrev}
              aria-label="Previous item"
              className="p-3 bg-white/5 hover:bg-white text-white hover:text-black border border-white/10 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next item"
              className="p-3 bg-white/5 hover:bg-white text-white hover:text-black border border-white/10 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Carousel Reel */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.slice(0, 4).map((product, idx) => {
            const isWishlisted = wishlistIds.includes(product.id);
            const isSlideActive = idx === (currentIndex % 4);

            return (
              <div
                key={product.id}
                className={`group relative bg-[#121214] border transition-all duration-300 flex flex-col justify-between overflow-hidden ${
                  isSlideActive
                    ? 'border-white/50 shadow-xl shadow-white/5'
                    : 'border-white/10 hover:border-white/30'
                }`}
              >
                {/* Top Badge Bar */}
                <div className="p-4 flex items-center justify-between z-10 bg-[#121214] border-b border-white/5">
                  <span className="text-[9px] font-mono tracking-widest text-white/70 uppercase">
                    NEW ARRIVAL · {product.specs.silhouette}
                  </span>
                  <button
                    onClick={() => onToggleWishlist(product)}
                    aria-label="Wishlist"
                    className="text-white/60 hover:text-white transition-colors cursor-pointer"
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${
                        isWishlisted ? 'fill-white text-white' : 'stroke-[1.75]'
                      }`}
                    />
                  </button>
                </div>

                {/* Product Image Area */}
                <div
                  onClick={() => onSelectProduct(product)}
                  className="aspect-[3/4] relative overflow-hidden bg-black cursor-pointer"
                >
                  <img
                    src={product.images.primary}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale contrast-110 transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />

                  {/* Price Tag */}
                  <span className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-md px-2.5 py-1 text-white font-mono text-xs border border-white/10 font-bold tabular-nums">
                    ${product.price} USD
                  </span>
                </div>

                {/* Product Meta & Add to Cart */}
                <div className="p-4 space-y-3 bg-[#121214] border-t border-white/5">
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-white/40 uppercase block">
                      {product.category}
                    </span>
                    <h3
                      onClick={() => onSelectProduct(product)}
                      className="font-display font-bold text-sm text-white hover:text-white/80 transition-colors truncate cursor-pointer"
                    >
                      {product.name}
                    </h3>
                  </div>

                  <button
                    onClick={() => onAddToCart(product)}
                    className="w-full py-2 px-3 bg-white/10 hover:bg-white text-white hover:text-black font-mono text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer border border-white/10"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>ADD TO CART</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
