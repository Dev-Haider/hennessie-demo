import React, { useEffect, useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { FALLBACK_LOGO_URL, OFFICIAL_LOGO_URL } from '../data/storeData';

interface NavbarProps {
  cartCount: number;
  bagPulseKey: number;
  mobileMenuOpen: boolean;
  onMobileMenuOpenChange: (open: boolean) => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
  onNavigateSection: (sectionId: string) => void;
  onLogoClick?: () => void;
}

const NAV_LINKS = [
  { label: 'Shop', sectionId: 'shop' },
  { label: 'Custom', sectionId: 'custom-orders' },
  { label: 'Story', sectionId: 'about' },
];

export function Navbar({
  cartCount,
  bagPulseKey,
  mobileMenuOpen,
  onMobileMenuOpenChange,
  onOpenSearch,
  onOpenCart,
  onNavigateSection,
  onLogoClick,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [logoSrc, setLogoSrc] = useState(OFFICIAL_LOGO_URL);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onOpenSearch();
      }
      if (event.key === 'Escape' && mobileMenuOpen) {
        onMobileMenuOpenChange(false);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, [onOpenSearch, mobileMenuOpen, onMobileMenuOpenChange]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 h-14 bg-[#111211]/92 backdrop-blur-md border-b text-[#F8F8F6] transition-[border-color,box-shadow] duration-[600ms] ease-[var(--ease-luxury-hover)] ${
          isScrolled
            ? 'border-white/15 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.45)]'
            : 'border-white/10 shadow-none'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4">
          {/* Left: Compact Logo + Refined HENNESSIE Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              if (onLogoClick) {
                onLogoClick();
              } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="group flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A96A] rounded-sm transition-opacity duration-[600ms] ease-[var(--ease-luxury-hover)] hover:opacity-85"
          >
            <img
              src={logoSrc}
              alt="Hennessie Handcrafted logo"
              referrerPolicy="no-referrer"
              onError={() => {
                if (logoSrc !== FALLBACK_LOGO_URL) {
                  setLogoSrc(FALLBACK_LOGO_URL);
                }
              }}
              className="h-7 w-7 rounded-full bg-white p-0.5 object-contain shrink-0 will-change-transform transition-transform duration-[600ms] ease-[var(--ease-luxury-hover)] group-hover:scale-105"
            />
            <span className="font-display text-xs font-bold tracking-[0.22em] uppercase text-[#F8F8F6]">
              HENNESSIE
            </span>
          </a>

          {/* Center (Desktop): Slim Nav Links with Calm 600ms Left-to-Right Underline Wipe */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-xs font-medium tracking-wide text-[#F8F8F6]/75"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.sectionId}
                href={`#${link.sectionId}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection(link.sectionId);
                }}
                className="group relative py-1 whitespace-nowrap shrink-0 hover:text-[#F8F8F6] transition-colors duration-[600ms] ease-[var(--ease-luxury-hover)]"
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 bottom-0 w-full h-[1.5px] bg-[#C8A96A] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-[600ms] ease-[var(--ease-luxury-hover)]"
                />
              </a>
            ))}
          </nav>

          {/* Right: Slim Search Trigger (⌘K) + Slim Bag Pill + Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Open product search"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/12 hover:border-white/25 text-[11px] font-medium text-[#F8F8F6] transition-[background-color,border-color,transform,box-shadow] duration-[600ms] ease-[var(--ease-luxury-hover)] hover:-translate-y-0.5 active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search className="w-3 h-3 text-[#C8A96A]" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden lg:inline-block font-mono-tech text-[10px] text-white/50 pl-1 border-l border-white/15">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping bag, ${cartCount} items`}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F8F8F6] hover:bg-[#C8A96A] text-[#111211] text-[11px] font-semibold transition-[background-color,color,transform,box-shadow] duration-[600ms] ease-[var(--ease-luxury-hover)] hover:-translate-y-0.5 active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-3 h-3" aria-hidden="true" />
              <span
                key={bagPulseKey}
                className={`font-mono-tech tabular-nums inline-block ${
                  bagPulseKey > 0 ? 'animate-bag-pop' : ''
                }`}
              >
                Bag ({cartCount})
              </span>
            </button>

            <button
              type="button"
              onClick={() => onMobileMenuOpenChange(true)}
              aria-expanded={mobileMenuOpen}
              aria-label="Open navigation menu"
              className="md:hidden inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/12 text-[#F8F8F6] transition-[background-color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] active:scale-[0.97] cursor-pointer"
            >
              <Menu className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Spring Slide-In Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="fixed inset-0 bg-[#0C0D0C]/70 backdrop-blur-xs animate-backdrop-fade"
            onClick={() => onMobileMenuOpenChange(false)}
          />
          <div className="relative z-10 w-72 max-w-[85vw] h-full bg-[#111211] border-l border-white/12 text-[#F8F8F6] p-6 flex flex-col justify-between animate-drawer-right">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-white/10">
                <span className="font-display text-sm font-bold tracking-[0.16em] uppercase">
                  HENNESSIE
                </span>
                <button
                  type="button"
                  onClick={() => onMobileMenuOpenChange(false)}
                  aria-label="Close navigation menu"
                  className="w-9 h-9 rounded-full bg-white/[0.08] hover:bg-white/[0.16] flex items-center justify-center text-white/80 hover:text-white transition-[background-color,color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-2">
                {NAV_LINKS.map((link, idx) => (
                  <a
                    key={link.sectionId}
                    href={`#${link.sectionId}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onMobileMenuOpenChange(false);
                      onNavigateSection(link.sectionId);
                    }}
                    style={{ animationDelay: `${idx * 60}ms` }}
                    className="animate-card-stagger px-3 py-3 rounded-xl font-display text-xl font-semibold text-[#F8F8F6] hover:bg-white/[0.06] hover:text-[#C8A96A] transition-[background-color,color] duration-[600ms] ease-[var(--ease-luxury-hover)]"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-white/10 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-white/50 space-y-1">
              <p>Columbia, MD 21045</p>
              <p>henncrafts@gmail.com</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
