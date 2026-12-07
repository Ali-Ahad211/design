import React, { useState } from 'react';
import { ArrowUpRight, ArrowRight, Twitter, Disc as Discord, Instagram, Youtube, Check } from 'lucide-react';

interface FooterProps {
  onSubscribe: (email: string) => void;
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSubscribe, onNavigate }) => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    onSubscribe(email);
    setIsSubscribed(true);
    setEmail('');
    setTimeout(() => setIsSubscribed(false), 4000);
  };

  return (
    <footer className="bg-[#121212] text-white pt-20 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Top Half: Brand, Navigation, Socials, & Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-stone-800">
          
          {/* Brand & Mission (4 cols) */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <div className="flex items-center gap-2 mb-5">
              <span className="w-6 h-6 flex items-center justify-center text-[#D8FF54]">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                  <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
                </svg>
              </span>
              <span className="font-display font-extrabold text-2xl tracking-tight text-white">
                ARTIFY
              </span>
            </div>

            <p className="text-sm text-stone-400 font-light leading-relaxed max-w-sm mb-6">
              The premier destination for museum-grade digital art, Hellenistic futurism, and algorithmic sculptures. Fostering equitable provenance for the next generation of visual culture.
            </p>

            {/* Social Media Links & "Follow us" */}
            <div>
              <span className="text-xs uppercase font-mono tracking-widest text-stone-400 block mb-3">
                Follow us
              </span>
              <div className="flex items-center gap-3">
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Twitter/X"
                  className="w-9 h-9 rounded-full bg-stone-800 text-stone-300 hover:text-[#121212] hover:bg-[#D8FF54] transition-colors flex items-center justify-center"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href="https://discord.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Discord"
                  className="w-9 h-9 rounded-full bg-stone-800 text-stone-300 hover:text-[#121212] hover:bg-[#D8FF54] transition-colors flex items-center justify-center"
                >
                  <Discord className="w-4 h-4" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-stone-800 text-stone-300 hover:text-[#121212] hover:bg-[#D8FF54] transition-colors flex items-center justify-center"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                  className="w-9 h-9 rounded-full bg-stone-800 text-stone-300 hover:text-[#121212] hover:bg-[#D8FF54] transition-colors flex items-center justify-center"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links (4 cols) */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8 text-sm">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-stone-400 block mb-4">
                Marketplace
              </span>
              <ul className="space-y-2.5">
                <li>
                  <button onClick={() => onNavigate('explore')} className="text-stone-300 hover:text-white transition-colors cursor-pointer">
                    All Artworks
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('collections')} className="text-stone-300 hover:text-white transition-colors cursor-pointer">
                    Trending Collections
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('artists')} className="text-stone-300 hover:text-white transition-colors cursor-pointer">
                    Featured Creators
                  </button>
                </li>
                <li>
                  <a href="#auctions" onClick={() => onNavigate('explore')} className="text-stone-300 hover:text-white transition-colors">
                    Live Bids
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-stone-400 block mb-4">
                Resources
              </span>
              <ul className="space-y-2.5">
                <li>
                  <span className="text-stone-300 hover:text-white transition-colors cursor-pointer">
                    Collector Guide
                  </span>
                </li>
                <li>
                  <span className="text-stone-300 hover:text-white transition-colors cursor-pointer">
                    Artist Grant Fund
                  </span>
                </li>
                <li>
                  <span className="text-stone-300 hover:text-white transition-colors cursor-pointer">
                    Contract Audit
                  </span>
                </li>
                <li>
                  <span className="text-stone-300 hover:text-white transition-colors cursor-pointer">
                    Gasless API
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter (4 cols) */}
          <div className="lg:col-span-4 flex flex-col justify-start">
            <span className="text-xs font-mono uppercase tracking-widest text-stone-400 block mb-2">
              Stay updated
            </span>
            <h4 className="font-display font-bold text-lg text-white mb-2">
              Receive the private weekly drop catalog
            </h4>
            <p className="text-xs text-stone-400 mb-5 leading-relaxed">
              Curated analyses, auction alerts, and exclusive invitations directly to your inbox.
            </p>

            <form onSubmit={handleSubmit} className="relative w-full">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="w-full bg-stone-900 border border-stone-700 rounded-full py-3 pl-5 pr-14 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-[#D8FF54] focus:ring-1 focus:ring-[#D8FF54] transition-colors"
              />

              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="absolute right-1.5 top-1.5 bottom-1.5 w-10 h-10 rounded-full bg-white text-[#121212] hover:bg-[#D8FF54] transition-colors flex items-center justify-center cursor-pointer active:scale-95 shadow"
              >
                {isSubscribed ? (
                  <Check className="w-4 h-4 text-emerald-600" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
              </button>
            </form>

            {isSubscribed && (
              <p className="text-xs text-[#D8FF54] mt-2 font-mono flex items-center gap-1">
                <Check className="w-3.5 h-3.5" />
                <span>Thank you for subscribing to ARTIFY Weekly.</span>
              </p>
            )}
          </div>

        </div>

        {/* Bottom Half: Copyright & Standards */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} ARTIFY Protocol Inc. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <span className="hover:text-stone-300 transition-colors cursor-pointer">
              Terms of Service
            </span>
            <span>·</span>
            <span className="hover:text-stone-300 transition-colors cursor-pointer">
              Privacy Policy
            </span>
            <span>·</span>
            <span className="hover:text-stone-300 transition-colors cursor-pointer">
              Smart Contract (ERC-721)
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
