import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Artwork, Artist } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  artworks: Artwork[];
  artists: Artist[];
  onClose: () => void;
  onSelectArtwork: (artwork: Artwork) => void;
  onSelectArtist: (artist: Artist) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  artworks,
  artists,
  onClose,
  onSelectArtwork,
  onSelectArtist,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const filteredArtworks = query.trim() === ''
    ? artworks.slice(0, 3)
    : artworks.filter(
        (a) =>
          a.title.toLowerCase().includes(query.toLowerCase()) ||
          a.category.toLowerCase().includes(query.toLowerCase()) ||
          a.artist.toLowerCase().includes(query.toLowerCase())
      );

  const filteredArtists = query.trim() === ''
    ? artists.slice(0, 2)
    : artists.filter(
        (art) =>
          art.name.toLowerCase().includes(query.toLowerCase()) ||
          art.handle.toLowerCase().includes(query.toLowerCase()) ||
          art.bio.toLowerCase().includes(query.toLowerCase())
      );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/70 backdrop-blur-md">
      <div 
        className="relative w-full max-w-2xl bg-[#F8F5F1] rounded-3xl shadow-2xl border border-[#E7E2DA] overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="p-4 sm:p-6 border-b border-[#E7E2DA] flex items-center gap-3">
          <Search className="w-5 h-5 text-stone-500" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search artworks, creators, categories (e.g. 'Greek', 'Luna', '3D')..."
            className="w-full bg-transparent text-base font-medium text-[#121212] placeholder-stone-400 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-xs font-mono text-stone-500 hover:text-black cursor-pointer px-2 py-1"
            >
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#EFEAE2] flex items-center justify-center text-[#121212] hover:bg-[#121212] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Area */}
        <div className="max-h-[60vh] overflow-y-auto p-6 space-y-6">
          {/* Artists section */}
          {filteredArtists.length > 0 && (
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#71717A] block mb-3">
                Creators ({filteredArtists.length})
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {filteredArtists.map((artist) => (
                  <div
                    key={artist.id}
                    onClick={() => {
                      onClose();
                      onSelectArtist(artist);
                    }}
                    className="p-3 bg-white rounded-2xl border border-[#E7E2DA] hover:border-[#121212] transition-all flex items-center justify-between cursor-pointer group shadow-sm hover:shadow"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={artist.avatar}
                        alt={artist.name}
                        className="w-10 h-10 rounded-full object-cover shrink-0 border border-stone-200"
                      />
                      <div className="min-w-0">
                        <p className="font-display font-bold text-sm text-[#121212] truncate flex items-center gap-1">
                          {artist.name}
                          {artist.verified && <CheckCircle2 className="w-3.5 h-3.5 text-[#121212]" />}
                        </p>
                        <p className="text-xs font-mono text-[#71717A] truncate">{artist.itemsCount}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-black transition-colors shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Artworks Section */}
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#71717A] block mb-3">
              Artworks ({filteredArtworks.length})
            </span>
            <div className="space-y-2.5">
              {filteredArtworks.map((art) => (
                <div
                  key={art.id}
                  onClick={() => {
                    onClose();
                    onSelectArtwork(art);
                  }}
                  className="p-3 bg-white rounded-2xl border border-[#E7E2DA] hover:border-[#121212] transition-all flex items-center justify-between cursor-pointer group shadow-sm hover:shadow"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <img
                      src={art.image}
                      alt={art.title}
                      className="w-12 h-12 rounded-xl object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-display font-bold text-sm text-[#121212] truncate group-hover:text-black">
                        {art.title}
                      </p>
                      <p className="text-xs text-[#71717A] truncate">
                        By <span className="font-medium text-[#121212]">{art.artist}</span> · {art.category}
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="font-display font-bold text-sm text-[#121212] tabular-nums block">
                      {art.priceEth} ETH
                    </span>
                    <span className="text-[10px] text-stone-400 font-mono">
                      {art.likes} likes
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {filteredArtworks.length === 0 && filteredArtists.length === 0 && (
            <div className="text-center py-12 text-[#71717A]">
              <p className="font-display font-bold text-base text-[#121212]">No results for "{query}"</p>
              <p className="text-xs mt-1">Try searching for styles like Abstract, 3D Art, or artists like Aris Nova.</p>
            </div>
          )}
        </div>

        {/* Footer tip */}
        <div className="p-3 bg-[#EFEAE2] border-t border-[#E7E2DA] text-center text-[11px] text-[#71717A] font-mono">
          Press ESC to exit search
        </div>
      </div>
    </div>
  );
};
