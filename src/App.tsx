import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BrandManifestoSection } from './components/BrandManifestoSection';
import { FeaturedCollectionSection } from './components/FeaturedCollectionSection';
import { Product3DShowcaseSection } from './components/Product3DShowcaseSection';
import { LookbookSection } from './components/LookbookSection';
import { BrandStorySection } from './components/BrandStorySection';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { NewArrivalsSection } from './components/NewArrivalsSection';
import { BrandExperienceSection } from './components/BrandExperienceSection';
import { NewsletterSection } from './components/NewsletterSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { SearchModal } from './components/SearchModal';
import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { AccountModal } from './components/AccountModal';
import { CustomCursor } from './components/CustomCursor';
import { LoadingScreen } from './components/LoadingScreen';
import { ToastContainer } from './components/ToastContainer';
import { PRODUCTS } from './data/streetwearData';
import { Product, CartItem, ToastMessage } from './types';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Cart State (Persisted in localStorage)
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('unbordered_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Wishlist State (Persisted in localStorage)
  const [wishlist, setWishlist] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('unbordered_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Modals & Drawers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Toast System
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (type: 'success' | 'info' | 'error', title: string, message?: string) => {
    const id = Date.now().toString() + Math.random().toString();
    setToasts((prev) => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem('unbordered_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('unbordered_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Global Keyboard Shortcuts (⌘K for Search, ESC to dismiss modals)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsCartOpen(false);
        setIsWishlistOpen(false);
        setIsSearchOpen(false);
        setIsAccountOpen(false);
        setSelectedProduct(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Handlers
  const handleAddToCart = (
    product: Product,
    colorHex?: string,
    colorName?: string,
    size: string = 'M',
    quantity: number = 1
  ) => {
    const colorObj = colorHex && colorName
      ? { name: colorName, hex: colorHex, code: 'CUSTOM' }
      : product.colors[0];

    const uniqueId = `${product.id}-${colorObj.hex}-${size}`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === uniqueId);
      if (existing) {
        return prev.map((item) =>
          item.id === uniqueId ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          id: uniqueId,
          product,
          selectedColor: colorObj,
          selectedSize: size,
          quantity,
        },
      ];
    });

    addToast(
      'success',
      'Added to Shopping Bag',
      `${product.name} (${colorObj.name} · Size ${size}) reserved.`
    );
  };

  const handleUpdateCartQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
    addToast('info', 'Item Removed', 'Piece removed from shopping bag.');
  };

  const handleToggleWishlist = (product: Product) => {
    const exists = wishlist.some((p) => p.id === product.id);
    if (exists) {
      setWishlist((prev) => prev.filter((p) => p.id !== product.id));
      addToast('info', 'Removed from Wishlist', product.name);
    } else {
      setWishlist((prev) => [...prev, product]);
      addToast('success', 'Saved to Wishlist', product.name);
    }
  };

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleQuickViewOutfit = (title: string) => {
    const found = PRODUCTS.find((p) => p.name.includes(title) || title.includes(p.name));
    if (found) {
      setSelectedProduct(found);
    } else {
      setSelectedProduct(PRODUCTS[0]);
    }
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistIds = wishlist.map((p) => p.id);

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#EDEDED] font-sans selection:bg-white selection:text-black">
      {/* 1. Cinematic Loading Screen */}
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      {/* 2. Custom Smooth Luxury Cursor */}
      <CustomCursor />

      {/* 3. Sticky Luxury Navigation Bar */}
      <Navbar
        cartCount={totalCartCount}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenAccount={() => setIsAccountOpen(true)}
        onNavigate={handleNavigate}
      />

      {/* Main Page Sections */}
      <main>
        {/* Section 4: Full-Screen Hero (Automatic Outfit Transition + 3D Toggle) */}
        <HeroSection
          onExploreClick={() => handleNavigate('featured-collection')}
          onQuickViewOutfit={handleQuickViewOutfit}
        />

        {/* Section 5: Brand Manifesto Section ("WE BUILD ARMOR FOR EVERY WINTER") */}
        <BrandManifestoSection />

        {/* Section 6: Featured Collection — DROP 01 */}
        <FeaturedCollectionSection
          products={PRODUCTS}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onSelectProduct={(product) => setSelectedProduct(product)}
          onAddToCart={(product) => handleAddToCart(product)}
        />

        {/* Section 7: 3D Interactive Product Showcase */}
        <Product3DShowcaseSection
          featuredProduct={PRODUCTS[1]}
          onAddToCart={handleAddToCart}
        />

        {/* Section 8: Lookbook Gallery */}
        <LookbookSection />

        {/* Section 9: Brand Story Section ("BEYOND ORDINARY STREETWEAR") */}
        <BrandStorySection />

        {/* Section 10: Craftsmanship Section (01 Materials, 02 Silhouettes, 03 Functional Design) */}
        <CraftsmanshipSection />

        {/* Section 11: New Arrivals Section (Autoplay Carousel) */}
        <NewArrivalsSection
          products={PRODUCTS}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onSelectProduct={(product) => setSelectedProduct(product)}
          onAddToCart={(product) => handleAddToCart(product)}
        />

        {/* Section 12: Interactive Brand Experience Section ("DEFINE YOUR OWN ARMOR") */}
        <BrandExperienceSection
          onExploreCollection={() => handleNavigate('featured-collection')}
        />

        {/* Section 13: Newsletter Section ("STAY UNBORDERED") */}
        <NewsletterSection
          onSubscribe={(email) => {
            addToast('success', 'Subscription Confirmed', `${email} added to private dispatch.`);
          }}
        />
      </main>

      {/* Section 14: Dark Luxury Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Drawers & Overlays */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveFromCart}
        onCheckoutSuccess={() => {
          setCartItems([]);
          addToast('success', 'Order Confirmed', 'Confirmation dispatch sent to your client portal.');
        }}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlist={wishlist}
        onRemove={(id) => setWishlist((prev) => prev.filter((p) => p.id !== id))}
        onMoveToCart={(product) => handleAddToCart(product)}
        onSelectProduct={(product) => setSelectedProduct(product)}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={PRODUCTS}
        onSelectProduct={(product) => setSelectedProduct(product)}
      />

      <ProductQuickViewModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(product, colorHex, colorName, size, qty) => {
          handleAddToCart(product, colorHex, colorName, size, qty);
          setSelectedProduct(null);
        }}
        isWishlisted={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
      />

      <AccountModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
      />

      {/* Toast Feedback */}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />
    </div>
  );
}
