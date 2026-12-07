import React from 'react';
import { X, CheckCircle2, ArrowUpRight, Heart } from 'lucide-react';
import { Artist, Artwork } from '../types';

interface ArtistDetailModalProps {
  artist: Artist | null;
  artworks: Artwork[];
  onClose: () => void;
  onSelectArtwork: (artwork: Artwork) => void;
}

export const ArtistDetailModal: React.FC<ArtistDetailModalProps> = ({
  artist,
  artworks,
  onClose,
  onSelectArtwork,
}) => {
  if (!artist) return null;

  const artistArtworks = artworks.filter(
    (a) => a.artist.toLowerCase() === artist.name.toLowerCase()
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/70 backdrop-blur-md overflow-y-auto">
      <div 
        className="relative w-full max-w-3xl bg-[#F8F5F1] rounded-3xl lg:rounded-[36px] shadow-2xl overflow-hidden border border-[#E7E2DA] my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close creator profile"
          className="absolute top-5 right-5 z-30 w-10 h-10 rounded-full bg-white/90 text-[#121212] hover:bg-[#121212] hover:text-white transition-all flex items-center justify-center shadow cursor-pointer focus:outline-none"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Cover Banner */}
        <div className="relative h-48 sm:h-60 w-full overflow-hidden bg-[#E2DBD1]">
          <img
            src={artist.coverImage}
            alt={`${artist.name} artwork background`}
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        </div>

        {/* Body content */}
        <div className="p-6 sm:p-8 relative">
          {/* Avatar overlap */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between -mt-16 sm:-mt-20 mb-6 gap-4">
            <div className="flex items-end gap-4">
              <div className="relative">
                <img
                  src={artist.avatar}
                  alt={artist.name}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-[#F8F5F1] object-cover shadow-xl bg-stone-900"
                />
                {artist.verified && (
                  <div className="absolute bottom-1 right-1 bg-[#D8FF54] rounded-full p-1 shadow">
                    <CheckCircle2 className="w-4 h-4 text-[#121212]" />
                  </div>
                )}
              </div>

              <div>
                <h2 className="font-display font-extrabold text-2xl text-[#121212] flex items-center gap-2">
                  {artist.name}
                </h2>
                <p className="text-xs font-mono text-[#71717A]">{artist.handle}</p>
              </div>
            </div>

            {/* Quick Stats Pill */}
            <div className="flex items-center gap-4 bg-[#EFEAE2] px-4 py-2 rounded-2xl border border-[#E7E2DA] text-xs">
              <div>
                <span className="text-[10px] uppercase text-[#71717A] block">Items</span>
                <span className="font-mono font-bold text-[#121212]">{artist.itemsCount}</span>
              </div>
              <div className="h-6 w-[1px] bg-[#D5CFCA]" />
              <div>
                <span className="text-[10px] uppercase text-[#71717A] block">Followers</span>
                <span className="font-mono font-bold text-[#121212]">{artist.followers}</span>
              </div>
              <div className="h-6 w-[1px] bg-[#D5CFCA]" />
              <div>
                <span className="text-[10px] uppercase text-[#71717A] block">Volume</span>
                <span className="font-mono font-bold text-[#121212]">{artist.totalSalesEth}</span>
              </div>
            </div>
          </div>

          {/* Bio */}
          <p className="text-sm text-[#52525B] leading-relaxed max-w-2xl mb-8">
            {artist.bio}
          </p>

          {/* Artist's Artworks */}
          <div>
            <h3 className="font-display font-bold text-lg text-[#121212] mb-4">
              Original Drops by {artist.name}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {artistArtworks.length > 0 ? (
                artistArtworks.map((art) => (
                  <div
                    key={art.id}
                    onClick={() => {
                      onClose();
                      onSelectArtwork(art);
                    }}
                    className="p-3 bg-white rounded-2xl border border-[#E7E2DA] hover:border-[#121212] transition-all flex items-center gap-3 cursor-pointer group shadow-sm hover:shadow"
                  >
                    <img
                      src={art.image}
                      alt={art.title}
                      className="w-16 h-16 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-display font-bold text-sm text-[#121212] truncate group-hover:text-black">
                        {art.title}
                      </p>
                      <p className="text-xs font-mono text-[#71717A]">
                        {art.priceEth} ETH · {art.category}
                      </p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-[#EFEAE2] text-[#121212] group-hover:bg-[#121212] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-2 p-6 bg-[#EFEAE2] rounded-2xl text-center text-xs text-[#71717A]">
                  New drops by {artist.name} releasing this Friday.
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
