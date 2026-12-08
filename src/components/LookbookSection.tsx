import React, { useState } from 'react';
import { LOOKBOOK_ITEMS } from '../data/streetwearData';
import { Camera, Maximize2, Sparkles, MapPin } from 'lucide-react';

interface LookbookSectionProps {
  onSelectLook?: (item: typeof LOOKBOOK_ITEMS[0]) => void;
}

export const LookbookSection: React.FC<LookbookSectionProps> = ({ onSelectLook }) => {
  const [activeModalItem, setActiveModalItem] = useState<typeof LOOKBOOK_ITEMS[0] | null>(null);

  return (
    <section id="lookbook" className="relative py-28 px-4 sm:px-8 bg-[#070708] border-b border-white/10">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div className="space-y-3">
            <span className="text-[11px] font-mono tracking-[0.25em] text-white/50 uppercase block">
              EDITORIAL CAMPAIGN // ISSUE 01
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight text-white uppercase">
              LOOKBOOK GALLERY
            </h2>
          </div>
          <div className="text-right text-xs font-mono text-white/40 max-w-xs">
            A MONOCHROMATIC STUDY OF GEOMETRIC RESILIENCE AND OVERSIZED VOLUMES IN URBAN WINTER.
          </div>
        </div>

        {/* Asymmetric Magazine Spread Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Tile 1: Tall Full-Body Portrait (Span 7 cols) */}
          <div
            onClick={() => setActiveModalItem(LOOKBOOK_ITEMS[0])}
            className="md:col-span-7 group relative bg-[#121214] border border-white/10 overflow-hidden cursor-pointer"
          >
            <div className="aspect-[3/4] relative overflow-hidden">
              <img
                src={LOOKBOOK_ITEMS[0].image}
                alt={LOOKBOOK_ITEMS[0].title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale contrast-115 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-80" />

              {/* Editorial typography overlay */}
              <div className="absolute bottom-6 left-6 right-6 space-y-2">
                <div className="flex items-center gap-2 text-[10px] font-mono text-white/60">
                  <MapPin className="w-3 h-3" />
                  <span>{LOOKBOOK_ITEMS[0].location}</span>
                </div>
                <h3 className="text-2xl font-display font-black text-white uppercase tracking-tight">
                  {LOOKBOOK_ITEMS[0].title}
                </h3>
                <p className="text-xs text-white/70 max-w-md font-mono">
                  {LOOKBOOK_ITEMS[0].caption}
                </p>
              </div>

              <div className="absolute top-4 right-4 p-2 bg-black/60 backdrop-blur-md border border-white/20 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Tile 2 & 3: Right Stack (Span 5 cols) */}
          <div className="md:col-span-5 flex flex-col gap-8">
            {/* Tile 2: Motion Streetwear Portrait */}
            <div
              onClick={() => setActiveModalItem(LOOKBOOK_ITEMS[1])}
              className="group relative bg-[#121214] border border-white/10 overflow-hidden cursor-pointer"
            >
              <div className="aspect-[4/5] relative overflow-hidden">
                <img
                  src={LOOKBOOK_ITEMS[1].image}
                  alt={LOOKBOOK_ITEMS[1].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale contrast-110 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-5 left-5 right-5 space-y-1">
                  <span className="text-[10px] font-mono text-white/50">{LOOKBOOK_ITEMS[1].location}</span>
                  <h4 className="text-lg font-display font-bold text-white uppercase">
                    {LOOKBOOK_ITEMS[1].title}
                  </h4>
                  <p className="text-xs text-white/60 font-mono">
                    {LOOKBOOK_ITEMS[1].caption}
                  </p>
                </div>
              </div>
            </div>

            {/* Tile 3: Macro Fabric Detail */}
            <div
              onClick={() => setActiveModalItem(LOOKBOOK_ITEMS[4])}
              className="group relative bg-[#121214] border border-white/10 overflow-hidden cursor-pointer"
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <img
                  src={LOOKBOOK_ITEMS[4].image}
                  alt={LOOKBOOK_ITEMS[4].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale contrast-125 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-5 left-5 right-5 space-y-1">
                  <span className="text-[10px] font-mono text-white/50">{LOOKBOOK_ITEMS[4].location}</span>
                  <h4 className="text-lg font-display font-bold text-white uppercase">
                    {LOOKBOOK_ITEMS[4].title}
                  </h4>
                  <p className="text-xs text-white/60 font-mono">
                    {LOOKBOOK_ITEMS[4].caption}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Tile 4: Full Panoramic Editorial Duo Spread (Span 12 cols) */}
          <div
            onClick={() => setActiveModalItem(LOOKBOOK_ITEMS[2])}
            className="md:col-span-12 group relative bg-[#121214] border border-white/10 overflow-hidden cursor-pointer mt-4"
          >
            <div className="aspect-[16/9] sm:aspect-[21/9] relative overflow-hidden">
              <img
                src={LOOKBOOK_ITEMS[2].image}
                alt={LOOKBOOK_ITEMS[2].title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale contrast-110 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-2 max-w-xl">
                  <span className="text-[10px] font-mono tracking-widest text-white/50 uppercase block">
                    {LOOKBOOK_ITEMS[2].location}
                  </span>
                  <h3 className="text-2xl sm:text-4xl font-display font-black text-white uppercase tracking-tight">
                    {LOOKBOOK_ITEMS[2].title}
                  </h3>
                  <p className="text-sm text-white/70 font-mono">
                    {LOOKBOOK_ITEMS[2].caption}
                  </p>
                </div>
                <div className="text-xs font-mono text-white/50">
                  SHADOW & RESILIENCE // 2026 ARCHIVE
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox / Quick Look Modal */}
      {activeModalItem && (
        <div
          onClick={() => setActiveModalItem(null)}
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 sm:p-8 animate-in fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-[#121214] border border-white/20 p-6 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="text-xs font-mono text-white/60">
                {activeModalItem.location}
              </span>
              <button
                onClick={() => setActiveModalItem(null)}
                className="text-xs font-mono uppercase text-white/60 hover:text-white px-2 py-1 border border-white/20"
              >
                CLOSE [ESC]
              </button>
            </div>
            <div className="max-h-[70vh] overflow-hidden flex items-center justify-center">
              <img
                src={activeModalItem.image}
                alt={activeModalItem.title}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto object-contain grayscale"
              />
            </div>
            <div className="space-y-1">
              <h4 className="text-xl font-display font-bold text-white uppercase">
                {activeModalItem.title}
              </h4>
              <p className="text-xs font-mono text-white/70">
                {activeModalItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
