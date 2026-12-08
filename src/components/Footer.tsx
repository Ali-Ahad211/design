import React from 'react';
import { Instagram, Facebook, Globe, ArrowUp, Shield } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#070708] text-white border-t border-white/10 pt-20 pb-12 px-6 sm:px-10 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Top Grid: Brand & Link Directories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column (Span 2 cols) */}
          <div className="lg:col-span-2 space-y-5">
            <div>
              <span className="font-display text-2xl font-black tracking-tight uppercase block">
                UNBORDERED
              </span>
              <span className="text-[10px] font-mono tracking-[0.25em] text-white/40 uppercase block">
                LUXURY STREETWEAR ARMOR
              </span>
            </div>
            <p className="text-xs text-white/60 font-sans leading-relaxed max-w-sm">
              We turn oversized silhouettes into structured statements. Engineered in Tokyo and Milan to withstand extreme winter cold through heavyweight 620 GSM fleece, 850-fill down, and architectural design.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-4 pt-2">
              <a
                href="#instagram"
                aria-label="Instagram"
                onClick={(e) => e.preventDefault()}
                className="p-2 border border-white/15 text-white/70 hover:text-white hover:border-white hover:scale-110 transition-all cursor-pointer"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#facebook"
                aria-label="Facebook"
                onClick={(e) => e.preventDefault()}
                className="p-2 border border-white/15 text-white/70 hover:text-white hover:border-white hover:scale-110 transition-all cursor-pointer"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#pinterest"
                aria-label="Pinterest"
                onClick={(e) => e.preventDefault()}
                className="p-2 border border-white/15 text-white/70 hover:text-white hover:border-white hover:scale-110 transition-all cursor-pointer"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Shop Column */}
          <div className="space-y-4">
            <span className="text-[11px] font-mono tracking-widest text-white/40 uppercase block">
              COLLECTIONS
            </span>
            <ul className="space-y-2.5 text-xs font-mono text-white/70">
              <li>
                <button
                  onClick={() => onNavigate('drop-01')}
                  className="hover:text-white hover:translate-x-1 transition-all cursor-pointer"
                >
                  DROP 01: ARMOR
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('featured-collection')}
                  className="hover:text-white hover:translate-x-1 transition-all cursor-pointer"
                >
                  ARCHITECTURAL HOODIES
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('3d-showcase')}
                  className="hover:text-white hover:translate-x-1 transition-all cursor-pointer"
                >
                  THERMAL DOWN PUFFERS
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('new-arrivals')}
                  className="hover:text-white hover:translate-x-1 transition-all cursor-pointer"
                >
                  NEW ARRIVALS
                </button>
              </li>
            </ul>
          </div>

          {/* About Column */}
          <div className="space-y-4">
            <span className="text-[11px] font-mono tracking-widest text-white/40 uppercase block">
              ABOUT US
            </span>
            <ul className="space-y-2.5 text-xs font-mono text-white/70">
              <li>
                <button
                  onClick={() => onNavigate('brand-story')}
                  className="hover:text-white hover:translate-x-1 transition-all cursor-pointer"
                >
                  BRAND PHILOSOPHY
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('craftsmanship')}
                  className="hover:text-white hover:translate-x-1 transition-all cursor-pointer"
                >
                  CRAFTSMANSHIP & GSM
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('lookbook')}
                  className="hover:text-white hover:translate-x-1 transition-all cursor-pointer"
                >
                  EDITORIAL ARCHIVE
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('brand-manifesto')}
                  className="hover:text-white hover:translate-x-1 transition-all cursor-pointer"
                >
                  WINTER MANIFESTO
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Care Column */}
          <div className="space-y-4">
            <span className="text-[11px] font-mono tracking-widest text-white/40 uppercase block">
              CLIENT SERVICES
            </span>
            <ul className="space-y-2.5 text-xs font-mono text-white/70">
              <li className="hover:text-white transition-colors cursor-pointer">
                COMPLIMENTARY GLOBAL SHIPPING
              </li>
              <li className="hover:text-white transition-colors cursor-pointer">
                LIFETIME REPAIR GUARANTEE
              </li>
              <li className="hover:text-white transition-colors cursor-pointer">
                SIZE & SILHOUETTE GUIDE
              </li>
              <li className="hover:text-white transition-colors cursor-pointer">
                CONCIERGE: CARE@UNBORDERED.COM
              </li>
            </ul>
          </div>
        </div>

        {/* Giant Monolith Footprint Wordmark */}
        <div className="border-t border-white/10 pt-10 flex flex-col items-center justify-center">
          <span className="font-display text-[14vw] leading-none font-black text-white/5 select-none tracking-tight uppercase">
            UNBORDERED
          </span>
        </div>

        {/* Bottom Bar: Copyright, Terms & Back to Top */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-white/40 gap-4">
          <div className="flex items-center gap-4">
            <span>© 2026 UNBORDERED STUDIOS INC. ALL RIGHTS RESERVED.</span>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={() => onNavigate('newsletter')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              DISPATCH
            </button>
            <span>·</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-white/70 hover:text-white transition-colors cursor-pointer"
            >
              <span>BACK TO SUMMIT</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
