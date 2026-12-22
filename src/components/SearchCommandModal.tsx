import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { PRODUCTS, QUICK_SEARCH_CHIPS, type Product } from '../data/storeData';

interface SearchCommandModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onSearchInShop: (query: string) => void;
}

export function SearchCommandModal({
  isOpen,
  onClose,
  onSelectProduct,
  onSearchInShop,
}: SearchCommandModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.materialHighlight.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:pt-20"
      role="dialog"
      aria-modal="true"
      aria-label="Search Hennessie Handcrafted catalog"
    >
      <div
        className="fixed inset-0 bg-[#0C0D0C]/80 backdrop-blur-md animate-backdrop-fade"
        onClick={onClose}
      />
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 w-full max-w-2xl rounded-2xl bg-[#161716] border border-white/15 shadow-2xl overflow-hidden text-[#F8F8F6] animate-modal-spring"
      >
        {/* Search Input Header */}
        <div className="px-5 py-4 border-b border-white/10 flex items-center gap-3">
          <Search className="w-5 h-5 text-[#C8A96A] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pet doormats, wreaths, soy candles, shell dishes..."
            aria-label="Search products"
            className="flex-1 bg-transparent text-base text-[#F8F8F6] placeholder:text-white/40 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs font-mono-tech uppercase tracking-wider text-white/50 hover:text-white transition-colors duration-[600ms] ease-[var(--ease-luxury-hover)] cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-white/70 hover:text-white transition-[background-color,color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] active:scale-[0.95] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 max-h-[68vh] overflow-y-auto">
          {query.trim() === '' ? (
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#C8A96A] mb-3.5">
                Quick Search
              </p>
              <div className="flex flex-wrap gap-2">
                {QUICK_SEARCH_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setQuery(chip)}
                    className="px-3.5 py-2 rounded-full bg-white/[0.06] hover:bg-[#C8A96A] hover:text-[#111211] border border-white/10 text-xs font-medium text-[#F8F8F6] transition-[background-color,color,border-color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer"
                  >
                    {chip}
                  </button>
                ))}
              </div>

              <div className="mt-7 pt-5 border-t border-white/10 flex items-center justify-between text-xs text-white/50">
                <span>All 36 small-batch &amp; custom pieces indexed</span>
                <span className="hidden sm:inline font-mono-tech">ESC to close</span>
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="py-10 text-center">
              <p className="font-display text-xl font-semibold text-[#F8F8F6]">
                No objects matched “{query}”
              </p>
              <p className="mt-1.5 text-sm text-white/55">
                Try searching doormat, wreath, candle, shell, or crochet.
              </p>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#C8A96A]">
                  {results.length} Matching Objects
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onSearchInShop(query);
                  }}
                  className="group inline-flex items-center gap-1.5 text-xs font-medium text-[#F8F8F6]/80 hover:text-[#C8A96A] transition-colors duration-[600ms] ease-[var(--ease-luxury-hover)] cursor-pointer"
                >
                  <span>View all in Shop</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-[600ms] ease-[var(--ease-luxury-hover)] group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>

              <ul className="divide-y divide-white/10">
                {results.map((product) => (
                  <li key={product.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectProduct(product);
                      }}
                      className="w-full py-3 px-2 -mx-2 rounded-xl flex items-center gap-4 text-left hover:bg-white/[0.06] transition-[background-color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] cursor-pointer"
                    >
                      <div className="w-14 h-14 rounded-lg overflow-hidden bg-[#F5F3EE] p-1 shrink-0">
                        <img
                          src={product.mainImage}
                          alt={product.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain rounded-md"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#C8A96A]">
                            {product.category}
                          </p>
                          {product.soldOut && (
                            <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-white/55">
                              • Sold Out
                            </span>
                          )}
                        </div>
                        <p className="font-display text-base font-medium text-[#F8F8F6] truncate mt-0.5">
                          {product.name}
                        </p>
                      </div>
                      <span className="font-mono-tech text-xs sm:text-sm font-medium text-white/85 tabular-nums shrink-0">
                        {product.priceLabel}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
