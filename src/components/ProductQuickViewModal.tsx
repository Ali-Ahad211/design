import React, { useState, useEffect } from 'react';
import { Product, ProductColor } from '../types';
import { X, Heart, ShoppingBag, ShieldCheck, Check, Sparkles, Ruler } from 'lucide-react';

interface ProductQuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, colorHex: string, colorName: string, size: string, quantity: number) => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({
  product,
  onClose,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
}) => {
  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [activeImageKey, setActiveImageKey] = useState<'primary' | 'secondary' | 'macroDetail'>('primary');
  const [quantity, setQuantity] = useState(1);
  const [addedAnimation, setAddedAnimation] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0]);
      setSelectedSize(product.sizes[1] || product.sizes[0] || 'M');
      setActiveImageKey('primary');
      setQuantity(1);
      setAddedAnimation(false);
    }
  }, [product]);

  if (!product || !selectedColor) return null;

  const handleAdd = () => {
    onAddToCart(product, selectedColor.hex, selectedColor.name, selectedSize, quantity);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1600);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-4xl bg-[#121214] border border-white/20 shadow-2xl text-white overflow-hidden z-10 my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 text-white/60 hover:text-white bg-black/60 border border-white/10 transition-colors cursor-pointer"
          aria-label="Close details"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left Column: Multi-Angle Imagery & Thumbnails */}
          <div className="p-6 bg-[#0E0E10] flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/10 space-y-4">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-black border border-white/10">
              <img
                src={product.images[activeImageKey]}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale contrast-115 transition-all duration-500"
              />
              <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-md px-2.5 py-1 text-[10px] font-mono text-white/70 border border-white/10 uppercase">
                {activeImageKey === 'primary' ? 'SILHOUETTE FRONT' : activeImageKey === 'secondary' ? 'TEXTILE PROFILE' : 'MACRO GRAIN'}
              </div>
            </div>

            {/* Thumbnail Selectors */}
            <div className="grid grid-cols-3 gap-3">
              {(['primary', 'secondary', 'macroDetail'] as const).map((key) => (
                <button
                  key={key}
                  onClick={() => setActiveImageKey(key)}
                  className={`aspect-[4/3] border overflow-hidden transition-all cursor-pointer ${
                    activeImageKey === key
                      ? 'border-white opacity-100 scale-102'
                      : 'border-white/20 opacity-50 hover:opacity-80'
                  }`}
                >
                  <img
                    src={product.images[key]}
                    alt="Thumbnail"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Spec Details & Purchasing Configuration */}
          <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[10px] font-mono text-white/50 uppercase">
                  <span>{product.dropCode}</span>
                  <span className="text-white/80">{product.specs.origin}</span>
                </div>
                <h3 className="text-2xl font-display font-extrabold text-white uppercase tracking-tight">
                  {product.name}
                </h3>
                <div className="flex items-center gap-3 pt-1">
                  <span className="text-2xl font-mono font-bold text-white tabular-nums">
                    ${product.price} USD
                  </span>
                  <span className="text-[10px] font-mono text-white/60 bg-white/10 px-2 py-0.5 border border-white/15">
                    IN STOCK · EXPEDITION READY
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs text-white/70 font-sans leading-relaxed">
                {product.description}
              </p>

              {/* Color Selection */}
              <div className="space-y-2 pt-2 border-t border-white/10">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-white/50 uppercase">COLOR PALETTE</span>
                  <span className="text-white font-bold">{selectedColor.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  {product.colors.map((c: ProductColor) => (
                    <button
                      key={c.code}
                      onClick={() => setSelectedColor(c)}
                      className={`relative w-8 h-8 rounded-full border-2 transition-all cursor-pointer ${
                        selectedColor.code === c.code
                          ? 'border-white scale-110 shadow-lg shadow-white/20'
                          : 'border-white/20 hover:border-white/60'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    >
                      {selectedColor.code === c.code && (
                        <Check className="w-3.5 h-3.5 text-white/80 absolute inset-0 m-auto" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div className="space-y-2 pt-2 border-t border-white/10">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-white/50 uppercase">DIMENSION / SIZE</span>
                  <span className="text-white/40 flex items-center gap-1">
                    <Ruler className="w-3 h-3" /> OVERSIZED DROP
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s: string) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`min-w-[42px] py-2 px-3 text-xs font-mono font-bold border transition-all cursor-pointer ${
                        selectedSize === s
                          ? 'bg-white text-black border-white shadow-md'
                          : 'bg-white/[0.04] text-white/70 border-white/15 hover:border-white/40'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Technical Blueprint Specifications */}
              <div className="pt-2 border-t border-white/10 space-y-1.5 text-[11px] font-mono">
                <div className="flex justify-between text-white/50">
                  <span>FABRIC MASS:</span>
                  <span className="text-white">{product.specs.fabricWeight}</span>
                </div>
                <div className="flex justify-between text-white/50">
                  <span>COMPOSITION:</span>
                  <span className="text-white">{product.specs.composition}</span>
                </div>
                <div className="flex justify-between text-white/50">
                  <span>HARDWARE:</span>
                  <span className="text-white">{product.specs.hardware}</span>
                </div>
              </div>
            </div>

            {/* Bottom Actions: Add to Bag & Wishlist */}
            <div className="space-y-3 pt-4 border-t border-white/10">
              <div className="flex items-center gap-3">
                <button
                  onClick={handleAdd}
                  className="flex-1 py-3.5 px-6 bg-white hover:bg-neutral-200 text-black font-display font-bold text-xs uppercase tracking-[0.16em] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xl active:scale-98"
                >
                  {addedAnimation ? (
                    <span className="flex items-center gap-1.5 text-black">
                      <Check className="w-4 h-4" /> ADDED TO CART
                    </span>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>ADD ARMOR TO BAG · ${product.price * quantity}</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => onToggleWishlist(product)}
                  aria-label="Wishlist"
                  className="p-3.5 border border-white/20 hover:border-white text-white transition-colors cursor-pointer"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      isWishlisted ? 'fill-white text-white' : 'stroke-[1.75]'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-[10px] font-mono text-white/40">
                <ShieldCheck className="w-3.5 h-3.5 text-white/60" />
                <span>AUTHENTICITY GUARANTEED // INDIVIDUALLY NUMBERED TAG</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
