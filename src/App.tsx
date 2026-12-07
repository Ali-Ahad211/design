import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturedArtistsSection } from './components/FeaturedArtistsSection';
import { TrendingCollectionsSection } from './components/TrendingCollectionsSection';
import { CommunityBanner } from './components/CommunityBanner';
import { TrendingItemsSection } from './components/TrendingItemsSection';
import { Footer } from './components/Footer';
import { ArtworkDetailModal } from './components/ArtworkDetailModal';
import { ArtistDetailModal } from './components/ArtistDetailModal';
import { WalletModal } from './components/WalletModal';
import { SearchModal } from './components/SearchModal';
import { CommunityJoinModal } from './components/CommunityJoinModal';
import { ToastContainer } from './components/ToastContainer';
import { INITIAL_ARTWORKS, FEATURED_ARTISTS, TRENDING_COLLECTIONS } from './data/artworksData';
import { Artwork, Artist, WalletState, ToastMessage } from './types';

export default function App() {
  const [artworks, setArtworks] = useState<Artwork[]>(INITIAL_ARTWORKS);
  const [artists] = useState<Artist[]>(FEATURED_ARTISTS);
  const [collections] = useState(TRENDING_COLLECTIONS);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  // Modals
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);
  const [selectedArtist, setSelectedArtist] = useState<Artist | null>(null);
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);

  // Wallet State
  const [wallet, setWallet] = useState<WalletState>({
    isConnected: false,
    address: '',
    balanceEth: 0,
    provider: null,
  });

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (type: 'success' | 'info' | 'error', title: string, message?: string) => {
    const id = Date.now().toString() + Math.random().toString();
    setToasts((prev) => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Keyboard shortcut for Search (⌘K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchModalOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsSearchModalOpen(false);
        setSelectedArtwork(null);
        setSelectedArtist(null);
        setIsWalletModalOpen(false);
        setIsJoinModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Handlers
  const handleToggleLike = (artworkId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setArtworks((prev) =>
      prev.map((art) => {
        if (art.id === artworkId) {
          const nextLiked = !art.isLiked;
          const nextLikes = nextLiked ? art.likes + 1 : art.likes - 1;
          addToast(
            'success',
            nextLiked ? 'Added to favorites' : 'Removed from favorites',
            art.title
          );
          return { ...art, isLiked: nextLiked, likes: nextLikes };
        }
        return art;
      })
    );

    // Keep active selected artwork modal synced if open
    if (selectedArtwork && selectedArtwork.id === artworkId) {
      setSelectedArtwork((prev) =>
        prev
          ? {
              ...prev,
              isLiked: !prev.isLiked,
              likes: !prev.isLiked ? prev.likes + 1 : prev.likes - 1,
            }
          : null
      );
    }
  };

  const handleConnectWallet = (provider: 'MetaMask' | 'Coinbase' | 'Phantom' | 'WalletConnect') => {
    const randomHex = Array.from({ length: 4 }, () =>
      Math.floor(Math.random() * 65536)
        .toString(16)
        .padStart(4, '0')
    ).join('');
    const newAddress = `0x71C9${randomHex}8E10`;
    setWallet({
      isConnected: true,
      address: newAddress,
      balanceEth: 5.48,
      provider,
    });
    addToast('success', 'Wallet Connected', `Linked to ${provider} · 5.48 ETH available`);
  };

  const handleDisconnectWallet = () => {
    setWallet({
      isConnected: false,
      address: '',
      balanceEth: 0,
      provider: null,
    });
    addToast('info', 'Wallet Disconnected', 'You can reconnect anytime');
  };

  const handlePlaceBid = (artworkId: string, bidAmountEth: number) => {
    setArtworks((prev) =>
      prev.map((art) => {
        if (art.id === artworkId) {
          return {
            ...art,
            highestBidEth: bidAmountEth,
            bidsCount: art.bidsCount + 1,
          };
        }
        return art;
      })
    );

    if (wallet.isConnected) {
      setWallet((prev) => ({
        ...prev,
        balanceEth: Math.max(0, prev.balanceEth - 0.02), // small gas fee deduction
      }));
    }

    addToast(
      'success',
      'Bid Placed Successfully',
      `${bidAmountEth} ETH bid confirmed on smart contract`
    );
  };

  const handleQuickBid = (artwork: Artwork, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedArtwork(artwork);
  };

  const handleSelectCollection = (catName: string) => {
    setSelectedCategory(catName);
    const element = document.getElementById('explore');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBrowseAllCollections = () => {
    setSelectedCategory('All');
    const element = document.getElementById('explore');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigate = (sectionId: string) => {
    if (sectionId === 'about') {
      const el = document.querySelector('footer');
      el?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleJoinSuccess = (name: string, role: string) => {
    addToast('success', `Welcome to ARTIFY, ${name}!`, `Registered as ${role}. Exclusive drop invitations sent.`);
  };

  const handleNewsletterSubscribe = (email: string) => {
    addToast('success', 'Subscribed to ARTIFY Weekly', `Catalog updates will be sent to ${email}`);
  };

  return (
    <div className="min-h-screen bg-[#F8F5F1] text-[#121212] flex flex-col font-sans selection:bg-[#D8FF54] selection:text-[#121212]">
      {/* Navigation */}
      <Navbar
        wallet={wallet}
        onOpenWallet={() => setIsWalletModalOpen(true)}
        onOpenSearch={() => setIsSearchModalOpen(true)}
        onNavigate={handleNavigate}
      />

      {/* Main Content */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <HeroSection
          onExploreClick={() => handleNavigate('explore')}
          onArtistsClick={() => handleNavigate('artists')}
        />

        {/* 2. Featured Artists Section */}
        <FeaturedArtistsSection
          artists={artists}
          onSelectArtist={(artist) => setSelectedArtist(artist)}
        />

        {/* 3. Trending Collections Section */}
        <TrendingCollectionsSection
          collections={collections}
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCollection}
          onBrowseAll={handleBrowseAllCollections}
        />

        {/* 4. Community Banner */}
        <CommunityBanner onJoinClick={() => setIsJoinModalOpen(true)} />

        {/* 5. Trending Items ("Hot right now") */}
        <TrendingItemsSection
          artworks={artworks}
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => setSelectedCategory(cat)}
          onToggleLike={handleToggleLike}
          onSelectArtwork={(art) => setSelectedArtwork(art)}
          onQuickBid={handleQuickBid}
        />
      </main>

      {/* Footer */}
      <Footer
        onSubscribe={handleNewsletterSubscribe}
        onNavigate={handleNavigate}
      />

      {/* Modals */}
      <ArtworkDetailModal
        artwork={selectedArtwork}
        wallet={wallet}
        onClose={() => setSelectedArtwork(null)}
        onToggleLike={(id) => handleToggleLike(id)}
        onPlaceBid={handlePlaceBid}
        onOpenWallet={() => {
          setSelectedArtwork(null);
          setIsWalletModalOpen(true);
        }}
      />

      <ArtistDetailModal
        artist={selectedArtist}
        artworks={artworks}
        onClose={() => setSelectedArtist(null)}
        onSelectArtwork={(art) => setSelectedArtwork(art)}
      />

      <WalletModal
        isOpen={isWalletModalOpen}
        wallet={wallet}
        onClose={() => setIsWalletModalOpen(false)}
        onConnect={handleConnectWallet}
        onDisconnect={handleDisconnectWallet}
      />

      <SearchModal
        isOpen={isSearchModalOpen}
        artworks={artworks}
        artists={artists}
        onClose={() => setIsSearchModalOpen(false)}
        onSelectArtwork={(art) => setSelectedArtwork(art)}
        onSelectArtist={(artist) => setSelectedArtist(artist)}
      />

      <CommunityJoinModal
        isOpen={isJoinModalOpen}
        onClose={() => setIsJoinModalOpen(false)}
        onJoinSuccess={handleJoinSuccess}
      />

      {/* Toast Feedback */}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />
    </div>
  );
}
