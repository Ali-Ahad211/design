import React, { useState, useEffect, useRef } from 'react';
import { Product } from '../types';
import { Search, X, ArrowRight, CornerDownLeft } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  products,
  onSelectProduct,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const filteredProducts = query.trim() === ''
    ? products.slice(0, 4)
    : products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase()) ||
          p.specs.silhouette.toLowerCase().includes(query.toLowerCase())
      );

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex items-start justify-center pt-20 px-4 animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/85 backdrop-blur-md"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl bg-[#121214] border border-white/20 shadow-2xl overflow-hidden text-white">
        {/* Search Input Bar */}
        <div className="p-4 sm:p-6 border-b border-white/10 flex items-center gap-3">
          <Search className="w-5 h-5 text-white/50" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="SEARCH COLLECTION, HOODIE, PUFFER, SILHOUETTES..."
            className="w-full bg-transparent text-white placeholder-white/30 text-sm font-mono uppercase focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-white/40 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1.5 px-2 bg-white/5 hover:bg-white/15 text-white/60 text-[10px] font-mono border border-white/10 uppercase"
          >
            ESC
          </button>
        </div>

        {/* Quick Suggestion Pills */}
        <div className="p-4 bg-black/40 border-b border-white/5 flex items-center gap-2 overflow-x-auto text-[10px] font-mono text-white/60">
          <span className="text-white/40 uppercase whitespace-nowrap">POPULAR:</span>
          {['ARCH-01 HOODIE', 'TITAN PUFFER', 'TACTICAL TRENCH', '620 GSM'].map((tag) => (
            <button
              key={tag}
              onClick={() => setQuery(tag)}
              className="px-2.5 py-1 bg-white/[0.05] hover:bg-white/20 text-white rounded-xs border border-white/10 whitespace-nowrap transition-colors cursor-pointer"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="max-h-[55vh] overflow-y-auto p-4 sm:p-6 space-y-3">
          <div className="flex justify-between text-[10px] font-mono text-white/40 uppercase pb-2">
            <span>RESULTS ({filteredProducts.length})</span>
            <span>PRESS ENTER TO SELECT</span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="py-12 text-center text-xs font-mono text-white/40">
              NO MATCHING ARMOR PIECES FOUND FOR "{query}".
            </div>
          ) : (
            filteredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => {
                  onSelectProduct(product);
                  onClose();
                }}
                className="group flex items-center justify-between p-3 bg-white/[0.02] hover:bg-white/[0.08] border border-white/5 hover:border-white/20 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-16 bg-black border border-white/10 overflow-hidden shrink-0">
                    <img
                      src={product.images.primary}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover grayscale group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-white/50 uppercase block">
                      {product.category} · {product.specs.fabricWeight}
                    </span>
                    <h4 className="font-display font-bold text-sm text-white group-hover:text-white">
                      {product.name}
                    </h4>
                    <span className="text-xs font-mono text-white/80 font-bold tabular-nums">
                      ${product.price} USD
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-white/40 group-hover:text-white transition-colors">
                  <span className="hidden sm:inline">VIEW ARMOR</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
