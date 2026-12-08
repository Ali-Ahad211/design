import React, { useState, useEffect } from 'react';
import { Search, Heart, User, ShoppingBag, Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenSearch,
  onOpenAccount,
  onNavigate,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Shop', id: 'featured-collection' },
    { label: 'Male', id: 'featured-collection' },
    { label: 'Female', id: 'featured-collection' },
    { label: 'Collections', id: 'drop-01' },
    { label: 'About Us', id: 'brand-story' },
    { label: 'Contact', id: 'newsletter' },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0A0A0B]/90 backdrop-blur-md border-b border-white/10 py-3.5 shadow-2xl shadow-black/40'
            : 'bg-transparent py-5 border-b border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-8">
          {/* Left: Brand Logo Wordmark */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group text-left cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
            >
              <span className="font-display text-xl sm:text-2xl font-extrabold tracking-[-0.04em] text-white block group-hover:tracking-[-0.02em] transition-all duration-300">
                UNBORDERED
              </span>
              <span className="text-[9px] font-mono tracking-[0.25em] text-white/50 uppercase block -mt-1">
                WINTER ARMOR
              </span>
            </button>
          </div>

          {/* Center: Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleLinkClick(link.id)}
                className="group relative py-1 text-xs font-medium tracking-[0.14em] uppercase text-white/70 hover:text-white transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
              >
                {link.label}
                {/* Animated minimal underline */}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-white transition-all duration-300 ease-out group-hover:w-full" />
              </button>
            ))}
          </nav>

          {/* Right: Functional Action Icons */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Search */}
            <button
              onClick={onOpenSearch}
              aria-label="Search Collection"
              className="p-2 text-white/80 hover:text-white transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer relative group"
            >
              <Search className="w-4 h-4 stroke-[1.75]" />
              <span className="sr-only">Search</span>
            </button>

            {/* Wishlist */}
            <button
              onClick={onOpenWishlist}
              aria-label="View Wishlist"
              className="p-2 text-white/80 hover:text-white transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer relative group"
            >
              <Heart className="w-4 h-4 stroke-[1.75] group-hover:fill-white/20 transition-colors" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 bg-white text-black text-[10px] font-bold rounded-full flex items-center justify-center font-mono">
                  {wishlistCount}
                </span>
              )}
              <span className="sr-only">Wishlist</span>
            </button>

            {/* Account */}
            <button
              onClick={onOpenAccount}
              aria-label="Account details"
              className="p-2 text-white/80 hover:text-white transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer group"
            >
              <User className="w-4 h-4 stroke-[1.75]" />
              <span className="sr-only">Account</span>
            </button>

            {/* Live Shopping Bag */}
            <button
              onClick={onOpenCart}
              aria-label="Open Shopping Bag"
              className="flex items-center gap-2 pl-2.5 pr-3 py-1.5 bg-white/10 hover:bg-white text-white hover:text-black border border-white/15 transition-all duration-200 rounded-sm cursor-pointer ml-1"
            >
              <ShoppingBag className="w-4 h-4 stroke-[1.75]" />
              <span className="font-mono text-xs font-bold tabular-nums">
                {cartCount}
              </span>
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-white/80 hover:text-white transition-colors cursor-pointer ml-1"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-35 bg-[#0A0A0B] flex flex-col justify-between p-8 pt-28 lg:hidden animate-in fade-in duration-300">
          <div className="space-y-6">
            <span className="text-[10px] font-mono tracking-[0.25em] text-white/40 uppercase block">
              COLLECTION DIRECTORY // DROP 01
            </span>
            <div className="flex flex-col space-y-4">
              {navLinks.map((link, idx) => (
                <button
                  key={link.label}
                  onClick={() => handleLinkClick(link.id)}
                  className="group flex items-center justify-between text-2xl font-display font-bold text-white/90 hover:text-white py-2 border-b border-white/10 text-left transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-xs font-mono text-white/40">0{idx + 1}</span>
                    {link.label}
                  </span>
                  <ArrowUpRight className="w-5 h-5 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 flex flex-col gap-4">
            <div className="flex items-center justify-between text-xs text-white/50 font-mono">
              <span>UNBORDERED STUDIOS</span>
              <span>EST. 2026 // MONOCHROME</span>
            </div>
            <p className="text-xs text-white/70 max-w-sm">
              Architectural luxury streetwear crafted to withstand extreme cold while redefining negative space.
            </p>
          </div>
        </div>
      )}
    </>
  );
};
