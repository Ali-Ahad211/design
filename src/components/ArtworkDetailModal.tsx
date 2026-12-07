import React, { useState } from 'react';
import { X, Heart, Shield, CheckCircle2, Clock, Sparkles, ExternalLink, ArrowUpRight } from 'lucide-react';
import { Artwork, WalletState } from '../types';

interface ArtworkDetailModalProps {
  artwork: Artwork | null;
  wallet: WalletState;
  onClose: () => void;
  onToggleLike: (artworkId: string) => void;
  onPlaceBid: (artworkId: string, bidAmountEth: number) => void;
  onOpenWallet: () => void;
}

export const ArtworkDetailModal: React.FC<ArtworkDetailModalProps> = ({
  artwork,
  wallet,
  onClose,
  onToggleLike,
  onPlaceBid,
  onOpenWallet,
}) => {
  if (!artwork) return null;

  const minBid = Number(((artwork.highestBidEth || artwork.priceEth) + 0.1).toFixed(2));
  const [bidAmount, setBidAmount] = useState<number>(minBid);
  const [bidError, setBidError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleBidSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wallet.isConnected) {
      onOpenWallet();
      return;
    }
    if (bidAmount < minBid) {
      setBidError(`Bid must be at least ${minBid} ETH`);
      return;
    }
    if (bidAmount > wallet.balanceEth) {
      setBidError(`Insufficient balance (${wallet.balanceEth.toFixed(2)} ETH available)`);
      return;
    }
    setBidError(null);
    onPlaceBid(artwork.id, bidAmount);
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/70 backdrop-blur-md overflow-y-auto">
      <div 
        className="relative w-full max-w-4xl bg-[#F8F5F1] rounded-3xl lg:rounded-[36px] shadow-2xl overflow-hidden border border-[#E7E2DA] my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close details"
          className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-white/90 text-[#121212] hover:bg-[#121212] hover:text-white transition-all flex items-center justify-center shadow cursor-pointer focus:outline-none"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
          
          {/* Left Column: Full Artwork Presentation */}
          <div className="md:col-span-6 bg-[#EBE5DC] p-6 lg:p-8 flex flex-col justify-center items-center relative border-b md:border-b-0 md:border-r border-[#E7E2DA]">
            <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-xl border border-black/10 group">
              <img
                src={artwork.image}
                alt={artwork.title}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />

              {/* Heart toggle on image */}
              <button
                onClick={() => onToggleLike(artwork.id)}
                className={`absolute top-4 right-4 w-10 h-10 rounded-full backdrop-blur-md flex items-center justify-center transition-all cursor-pointer shadow ${
                  artwork.isLiked
                    ? 'bg-rose-500 text-white'
                    : 'bg-white/80 text-[#121212] hover:bg-white'
                }`}
              >
                <Heart className={`w-5 h-5 ${artwork.isLiked ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Quick Provenance pill */}
            <div className="mt-5 w-full bg-white/70 backdrop-blur-sm rounded-xl p-3 border border-[#E7E2DA] flex items-center justify-between text-xs">
              <span className="font-mono text-[#71717A]">ERC-721 · {artwork.edition}</span>
              <span className="font-mono font-medium text-[#121212]">Verified Contract</span>
            </div>
          </div>

          {/* Right Column: Title, Metadata, Bid History & Action */}
          <div className="md:col-span-6 p-6 lg:p-8 flex flex-col justify-between max-h-[85vh] overflow-y-auto">
            <div>
              {/* Category & Likes */}
              <div className="flex items-center justify-between text-xs text-[#71717A] mb-3">
                <span className="px-3 py-1 rounded-full bg-[#EFEAE2] font-semibold uppercase tracking-wider text-[#121212]">
                  {artwork.category}
                </span>
                <span className="font-mono">{artwork.likes.toLocaleString()} collectors favorited</span>
              </div>

              {/* Artwork Title */}
              <h2 className="font-display font-extrabold text-2xl lg:text-3xl text-[#121212] tracking-tight">
                {artwork.title}
              </h2>

              {/* Artist lockup */}
              <div className="mt-3 flex items-center gap-2.5 pb-5 border-b border-[#E7E2DA]">
                <img
                  src={artwork.artistAvatar}
                  alt={artwork.artist}
                  className="w-8 h-8 rounded-full border border-white object-cover"
                />
                <div>
                  <p className="text-sm font-bold text-[#121212] flex items-center gap-1">
                    {artwork.artist}
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#121212]" />
                  </p>
                  <p className="text-xs font-mono text-[#71717A]">{artwork.artistHandle}</p>
                </div>
              </div>

              {/* Description */}
              <p className="mt-4 text-xs sm:text-sm text-[#52525B] leading-relaxed">
                {artwork.description}
              </p>

              {/* Pricing Box */}
              <div className="mt-6 p-4 rounded-2xl bg-[#EFEAE2] border border-[#E3DDD4]">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-[11px] uppercase font-mono text-[#71717A] block">
                      Current Highest Bid
                    </span>
                    <p className="font-display font-extrabold text-2xl text-[#121212] tabular-nums">
                      {(artwork.highestBidEth || artwork.priceEth)} ETH
                    </p>
                    <p className="text-xs text-[#71717A]">
                      ≈ ${(((artwork.highestBidEth || artwork.priceEth)) * 3300).toLocaleString()} USD
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="text-[11px] uppercase font-mono text-[#71717A] block">
                      Auction Ends In
                    </span>
                    <p className="font-mono font-bold text-sm text-[#121212] flex items-center gap-1 mt-1 justify-end">
                      <Clock className="w-3.5 h-3.5 text-stone-500" />
                      <span>18h 42m 10s</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Bid Form */}
              <form onSubmit={handleBidSubmit} className="mt-5">
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <input
                      type="number"
                      step="0.05"
                      min={minBid}
                      value={bidAmount}
                      onChange={(e) => setBidAmount(parseFloat(e.target.value) || minBid)}
                      className="w-full bg-white border border-[#D5CFCA] rounded-2xl py-3 pl-4 pr-14 text-sm font-mono text-[#121212] focus:outline-none focus:border-[#121212]"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 font-mono text-xs font-bold text-stone-500">
                      ETH
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-3 rounded-2xl bg-[#121212] text-white hover:bg-black font-semibold text-sm transition-all shadow cursor-pointer active:scale-95 shrink-0"
                  >
                    {wallet.isConnected ? 'Place Bid' : 'Connect & Bid'}
                  </button>
                </div>

                {bidError && (
                  <p className="text-xs text-rose-600 mt-2 font-medium">{bidError}</p>
                )}

                {isSuccess && (
                  <div className="mt-3 p-3 rounded-xl bg-[#D8FF54]/30 border border-[#D8FF54] text-xs font-semibold text-[#121212] flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    <span>Bid of {bidAmount} ETH placed successfully!</span>
                  </div>
                )}
              </form>
            </div>

            {/* Spec details at base */}
            <div className="mt-6 pt-4 border-t border-[#E7E2DA] grid grid-cols-3 gap-2 text-[11px] text-[#71717A] font-mono">
              <div>
                <span className="block text-stone-400">Dimensions</span>
                <span className="text-[#121212] font-semibold">{artwork.dimensions}</span>
              </div>
              <div>
                <span className="block text-stone-400">Mint Year</span>
                <span className="text-[#121212] font-semibold">{artwork.createdYear}</span>
              </div>
              <div>
                <span className="block text-stone-400">Contract</span>
                <span className="text-[#121212] font-semibold">{artwork.contractAddress}</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
