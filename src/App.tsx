import React, { useEffect, useRef, useState } from 'react';
import { ShoppingBag, X } from 'lucide-react';
import type { FilterCategory, Product, ProductVariant } from './data/storeData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { LiquidWaveShowcase } from './components/LiquidWaveShowcase';
import { CategorySection } from './components/CategorySection';
import { BestsellersSection } from './components/BestsellersSection';
import { CustomOrderSpotlight } from './components/CustomOrderSpotlight';
import { StoryAndReviews } from './components/StoryAndReviews';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { ProductDetailView } from './components/ProductDetailView';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { CustomOrderModal } from './components/CustomOrderModal';
import { SearchCommandModal } from './components/SearchCommandModal';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All');
  const [shopSearchQuery, setShopSearchQuery] = useState('');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [bagPulseKey, setBagPulseKey] = useState(0);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [customModalItemType, setCustomModalItemType] = useState<string | undefined>(undefined);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isPageFadingOut, setIsPageFadingOut] = useState(false);
  const [addedBannerProduct, setAddedBannerProduct] = useState<string | null>(null);

  const transitionTimerRef = useRef<number | null>(null);
  const scrollTimerRef = useRef<number | null>(null);
  const bannerTimerRef = useRef<number | null>(null);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Centralized body scroll lock so modals/drawers never leave scroll stuck
  useEffect(() => {
    const anyOverlayOpen =
      isCartOpen || isSearchOpen || isCustomModalOpen || isMobileMenuOpen;
    document.body.style.overflow = anyOverlayOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen, isSearchOpen, isCustomModalOpen, isMobileMenuOpen]);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current !== null) window.clearTimeout(transitionTimerRef.current);
      if (scrollTimerRef.current !== null) window.clearTimeout(scrollTimerRef.current);
      if (bannerTimerRef.current !== null) window.clearTimeout(bannerTimerRef.current);
    };
  }, []);

  const runViewTransition = (afterSwap: () => void) => {
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
    }
    setIsPageFadingOut(true);
    transitionTimerRef.current = window.setTimeout(() => {
      afterSwap();
      setIsPageFadingOut(false);
    }, 220);
  };

  const scrollToSection = (sectionId: string) => {
    const performScroll = () => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (selectedProduct) {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
      runViewTransition(() => {
        setSelectedProduct(null);
        // Wait for Home DOM mount & paint before measuring target section offset
        scrollTimerRef.current = window.setTimeout(() => {
          requestAnimationFrame(() => {
            requestAnimationFrame(performScroll);
          });
        }, 60);
      });
    } else {
      performScroll();
    }
  };

  const handleReturnHome = () => {
    if (selectedProduct) {
      runViewTransition(() => {
        setSelectedProduct(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBackToShop = () => {
    scrollToSection('shop');
  };

  const handleOpenProductPage = (product: Product) => {
    runViewTransition(() => {
      setSelectedProduct(product);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  const handleSelectCategory = (category: FilterCategory) => {
    setShopSearchQuery('');
    setActiveCategory(category);
    scrollToSection('shop');
  };

  const handleSearchInShop = (query: string) => {
    setActiveCategory('All');
    setShopSearchQuery(query);
    scrollToSection('shop');
  };

  const handleAddToCart = (
    product: Product,
    quantityToAdd = 1,
    chosenVariant?: ProductVariant
  ) => {
    const activeVariant = chosenVariant ?? product.variants[0];
    if (product.soldOut || activeVariant?.soldOut) return;

    const cartItemKey = `${product.id}::${activeVariant?.id ?? 'default'}`;
    const unitPrice = activeVariant?.price ?? product.basePrice;
    const variantLabel = activeVariant?.label;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.cartItemKey === cartItemKey);
      if (existing) {
        return prev.map((item) =>
          item.cartItemKey === cartItemKey
            ? { ...item, quantity: item.quantity + quantityToAdd }
            : item
        );
      }
      return [
        ...prev,
        {
          cartItemKey,
          product,
          variantLabel,
          unitPrice,
          quantity: quantityToAdd,
        },
      ];
    });
    setBagPulseKey((k) => k + 1);

    const toastTitle = variantLabel ? `${product.name} (${variantLabel})` : product.name;
    setAddedBannerProduct(toastTitle);
    if (bannerTimerRef.current !== null) {
      window.clearTimeout(bannerTimerRef.current);
    }
    bannerTimerRef.current = window.setTimeout(() => {
      setAddedBannerProduct(null);
    }, 3200);
  };

  const handleUpdateQuantity = (cartItemKey: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartItemKey === cartItemKey
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartItemKey: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartItemKey !== cartItemKey));
  };

  const handleOpenCustomModal = (itemType?: string) => {
    setCustomModalItemType(itemType);
    setIsCustomModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F8F6] text-[#111211] overflow-x-clip">
      <Navbar
        cartCount={totalItems}
        bagPulseKey={bagPulseKey}
        mobileMenuOpen={isMobileMenuOpen}
        onMobileMenuOpenChange={setIsMobileMenuOpen}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigateSection={scrollToSection}
        onLogoClick={handleReturnHome}
      />

      <main className={`flex-1 ${selectedProduct ? 'bg-[#F8F8F6]' : 'bg-[#111211]'}`}>
        <div
          key={selectedProduct ? `pdp-${selectedProduct.id}` : 'home-storefront'}
          className={`animate-page-enter transition-[opacity,transform] duration-[220ms] ease-[var(--ease-in-out-silk)] ${
            isPageFadingOut ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'
          }`}
        >
          {selectedProduct ? (
            <ProductDetailView
              product={selectedProduct}
              onBackToShop={handleBackToShop}
              onSelectProduct={handleOpenProductPage}
              onAddToCart={handleAddToCart}
              onStartCustomForProduct={(name) => handleOpenCustomModal(name)}
            />
          ) : (
            <>
              <HeroSection
                onOpenCustomOrder={() => handleOpenCustomModal()}
                onJumpToDoormats={() => handleSelectCategory('Custom Gifts')}
              />

              <LiquidWaveShowcase
                onOpenProduct={handleOpenProductPage}
                onQuickAdd={(product) => handleAddToCart(product, 1)}
              />

              <CategorySection onSelectCategory={handleSelectCategory} />

              <BestsellersSection
                activeCategory={activeCategory}
                searchQuery={shopSearchQuery}
                onCategoryChange={setActiveCategory}
                onSearchQueryChange={setShopSearchQuery}
                onAddToCart={(product) => handleAddToCart(product, 1)}
                onOpenQuickView={handleOpenProductPage}
              />

              <CustomOrderSpotlight
                onOpenCustomOrder={() => handleOpenCustomModal()}
              />

              <StoryAndReviews />

              <FaqSection />
            </>
          )}
        </div>
      </main>

      <Footer
        onOpenCustomOrder={() => handleOpenCustomModal()}
        onNavigateSection={scrollToSection}
      />

      {addedBannerProduct && !isCartOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 max-w-sm rounded-full bg-[#111211] text-[#F8F8F6] px-4 py-3 shadow-2xl border border-white/15 flex items-center gap-3 animate-modal-spring"
        >
          <ShoppingBag className="w-4 h-4 text-[#C8A96A] shrink-0" aria-hidden="true" />
          <div className="text-xs leading-snug truncate">
            <span className="font-semibold">{addedBannerProduct}</span> added.
          </div>
          <button
            type="button"
            onClick={() => {
              setAddedBannerProduct(null);
              setIsCartOpen(true);
            }}
            className="font-mono-tech text-[11px] uppercase tracking-wider font-semibold text-[#C8A96A] hover:text-white hover:underline underline-offset-2 transition-colors duration-[600ms] ease-[var(--ease-luxury-hover)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Bag ({totalItems})
          </button>
          <button
            type="button"
            onClick={() => setAddedBannerProduct(null)}
            aria-label="Dismiss notification"
            className="text-white/50 hover:text-white transition-colors duration-[600ms] ease-[var(--ease-luxury-hover)] cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <SearchCommandModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={handleOpenProductPage}
        onSearchInShop={handleSearchInShop}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
        onBrowseShop={() => scrollToSection('shop')}
      />

      <CustomOrderModal
        isOpen={isCustomModalOpen}
        initialItemType={customModalItemType}
        onClose={() => setIsCustomModalOpen(false)}
      />
    </div>
  );
}
