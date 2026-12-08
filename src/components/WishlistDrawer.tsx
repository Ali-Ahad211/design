import React from 'react';
import { Product } from '../types';
import { X, Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlist: Product[];
  onRemove: (productId: string) => void;
  onMoveToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlist,
  onRemove,
  onMoveToCart,
  onSelectProduct,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-in fade-in duration-300">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#0E0E10] border-l border-white/10 text-white flex flex-col justify-between shadow-2xl">
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Heart className="w-5 h-5 fill-white" />
              <div>
                <h3 className="font-display font-bold text-lg uppercase tracking-tight">
                  SAVED SPECIMENS
                </h3>
                <span className="text-[10px] font-mono text-white/50">
                  {wishlist.length} {wishlist.length === 1 ? 'PIECE' : 'PIECES'} IN WISHLIST
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-white/60 hover:text-white transition-colors cursor-pointer"
              aria-label="Close wishlist"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Wishlist Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {wishlist.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <Heart className="w-12 h-12 stroke-[1] text-white/20" />
                <div className="space-y-1">
                  <p className="font-display text-lg font-bold uppercase">NO SAVED ARMOR</p>
                  <p className="text-xs text-white/50 font-mono">
                    Save pieces from the collection for future drops.
                  </p>
                </div>
              </div>
            ) : (
              wishlist.map((product) => (
                <div
                  key={product.id}
                  className="flex gap-4 pb-6 border-b border-white/5 items-start group"
                >
                  <div
                    onClick={() => {
                      onSelectProduct(product);
                      onClose();
                    }}
                    className="w-20 h-26 bg-[#161619] border border-white/10 overflow-hidden shrink-0 cursor-pointer"
                  >
                    <img
                      src={product.images.primary}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover grayscale group-hover:scale-105 transition-transform"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between h-26">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4
                          onClick={() => {
                            onSelectProduct(product);
                            onClose();
                          }}
                          className="font-display font-bold text-xs uppercase text-white truncate max-w-[190px] cursor-pointer hover:text-white/80"
                        >
                          {product.name}
                        </h4>
                        <button
                          onClick={() => onRemove(product.id)}
                          aria-label="Remove"
                          className="text-white/40 hover:text-white transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-[10px] font-mono text-white/50 pt-1">
                        {product.category} · {product.specs.fabricWeight}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="font-mono text-xs font-bold tabular-nums text-white">
                        ${product.price} USD
                      </span>
                      <button
                        onClick={() => {
                          onMoveToCart(product);
                          onRemove(product.id);
                        }}
                        className="py-1.5 px-3 bg-white text-black hover:bg-neutral-200 font-mono text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                      >
                        <ShoppingBag className="w-3 h-3" />
                        <span>MOVE TO BAG</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-white/10 bg-[#0A0A0B]">
            <p className="text-[10px] font-mono text-white/40 text-center">
              SAVED PIECES ARE RESERVED IN BROWSER STORAGE.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
