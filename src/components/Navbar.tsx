import React from 'react';
import { Search, ArrowUpRight, Wallet, Check } from 'lucide-react';
import { WalletState } from '../types';

interface NavbarProps {
  wallet: WalletState;
  onOpenWallet: () => void;
  onOpenSearch: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  wallet,
  onOpenWallet,
  onOpenSearch,
  onNavigate,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#F8F5F1]/90 backdrop-blur-md border-b border-[#E7E2DA]/80 transition-all">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          onClick={() => onNavigate('hero')}
          className="flex items-center gap-2 group text-left cursor-pointer focus:outline-none shrink-0"
          aria-label="ARTIFY Home"
        >
          {/* Small artistic 4-point star symbol */}
          <span className="w-6 h-6 flex items-center justify-center text-[#121212] group-hover:rotate-45 transition-transform duration-300">
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
              <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
            </svg>
          </span>
          <span className="font-display font-extrabold text-2xl tracking-tight text-[#121212] select-none">
            ARTIFY
          </span>
        </button>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#52525B]">
          <button
            onClick={() => onNavigate('explore')}
            className="hover:text-[#121212] transition-colors whitespace-nowrap cursor-pointer py-1 relative group focus:outline-none"
          >
            Explore
            <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#121212] transition-all group-hover:w-full" />
          </button>
          <button
            onClick={() => onNavigate('artists')}
            className="hover:text-[#121212] transition-colors whitespace-nowrap cursor-pointer py-1 relative group focus:outline-none"
          >
            Artists
            <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#121212] transition-all group-hover:w-full" />
          </button>
          <button
            onClick={() => onNavigate('collections')}
            className="hover:text-[#121212] transition-colors whitespace-nowrap cursor-pointer py-1 relative group focus:outline-none"
          >
            Collections
            <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#121212] transition-all group-hover:w-full" />
          </button>
          <button
            onClick={() => onNavigate('about')}
            className="hover:text-[#121212] transition-colors whitespace-nowrap cursor-pointer py-1 relative group focus:outline-none"
          >
            About
            <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#121212] transition-all group-hover:w-full" />
          </button>
        </nav>

        {/* Zone 3: Actions (Search + Connect Wallet) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onOpenSearch}
            className="w-10 h-10 rounded-full border border-[#E7E2DA] flex items-center justify-center text-[#121212] hover:bg-[#EFEAE2] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#121212]"
            aria-label="Search artworks and artists"
            title="Search artworks (⌘K)"
          >
            <Search className="w-4 h-4" />
          </button>

          {wallet.isConnected ? (
            <button
              onClick={onOpenWallet}
              className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#121212] text-white text-xs font-medium hover:bg-black transition-all cursor-pointer shadow-sm group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8FF54]"
            >
              <span className="w-2 h-2 rounded-full bg-[#D8FF54] animate-pulse" />
              <span className="font-mono tabular-nums">{wallet.balanceEth.toFixed(2)} ETH</span>
              <span className="text-stone-400">|</span>
              <span className="font-mono text-stone-300">
                {wallet.address.slice(0, 6)}...{wallet.address.slice(-4)}
              </span>
            </button>
          ) : (
            <button
              onClick={onOpenWallet}
              className="px-5 py-2.5 rounded-full bg-[#121212] text-white text-sm font-medium hover:bg-black transition-all duration-200 cursor-pointer shadow-sm hover:shadow active:scale-95 flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#121212]"
            >
              <Wallet className="w-3.5 h-3.5 text-[#D8FF54]" />
              <span>Connect Wallet</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
