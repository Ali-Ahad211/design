import React from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Artist } from '../types';

interface FeaturedArtistsSectionProps {
  artists: Artist[];
  onSelectArtist: (artist: Artist) => void;
}

export const FeaturedArtistsSection: React.FC<FeaturedArtistsSectionProps> = ({
  artists,
  onSelectArtist,
}) => {
  return (
    <section id="artists" className="py-20 lg:py-28 border-t border-[#E7E2DA]/80">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <span className="text-xs font-semibold tracking-widest text-[#71717A] uppercase block mb-3">
              FEATURED CREATORS
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#121212] tracking-tight">
              Creators shaping the future of art
            </h2>
          </div>
          <p className="text-sm text-[#71717A] max-w-sm leading-relaxed">
            Leading sculptors, digital visionaries, and generative architects curating exclusive limited drops.
          </p>
        </div>

        {/* 3 Artist Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {artists.map((artist) => (
            <div
              key={artist.id}
              onClick={() => onSelectArtist(artist)}
              className="group relative rounded-3xl overflow-hidden bg-[#EFEAE2] border border-[#E7E2DA] cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1.5 flex flex-col"
            >
              {/* Large Artistic Preview Image */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E5DFD6]">
                <img
                  src={artist.coverImage}
                  alt={`${artist.name} artwork showcase`}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
                  referrerPolicy="no-referrer"
                />

                {/* Subtle dark gradient overlay at bottom for legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-opacity duration-300" />

                {/* Floating Top Pill for Sales/Items */}
                <div className="absolute top-4 left-4 bg-[#121212]/80 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D8FF54]" />
                  <span>{artist.itemsCount}</span>
                </div>

                {/* Card Content Overlay */}
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                  <div className="flex items-center gap-3">
                    {/* Small Circular Profile Avatar */}
                    <div className="relative shrink-0">
                      <img
                        src={artist.avatar}
                        alt={artist.name}
                        className="w-12 h-12 rounded-full border-2 border-white object-cover shadow-md bg-stone-900"
                      />
                      {artist.verified && (
                        <div className="absolute -bottom-0.5 -right-0.5 bg-[#D8FF54] rounded-full p-0.5 shadow">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#121212]" />
                        </div>
                      )}
                    </div>

                    {/* Artist Details */}
                    <div>
                      <h3 className="font-display font-bold text-lg text-white group-hover:text-[#D8FF54] transition-colors flex items-center gap-1.5">
                        {artist.name}
                      </h3>
                      <p className="text-xs text-white/80 font-mono">
                        {artist.handle} · {artist.itemsCount}
                      </p>
                    </div>
                  </div>

                  {/* White Circular Arrow Button */}
                  <div className="w-11 h-11 rounded-full bg-white text-[#121212] group-hover:bg-[#D8FF54] flex items-center justify-center transition-all duration-300 shadow-md group-hover:rotate-45 shrink-0">
                    <ArrowUpRight className="w-5 h-5 text-[#121212]" />
                  </div>
                </div>
              </div>

              {/* Bottom bio snippet */}
              <div className="p-5 bg-[#F8F5F1] flex items-center justify-between text-xs text-[#71717A] border-t border-[#E7E2DA]">
                <span className="line-clamp-1">{artist.bio}</span>
                <span className="font-mono text-[#121212] font-semibold shrink-0 ml-3">
                  Vol: {artist.totalSalesEth}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
