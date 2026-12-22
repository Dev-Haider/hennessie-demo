import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowDownUp, Search, X } from 'lucide-react';
import {
  FILTER_TABS,
  PRODUCTS,
  type FilterCategory,
  type Product,
} from '../data/storeData';
import { ProductCard } from './ProductCard';
import { Reveal } from './Reveal';

type SortOption = 'featured' | 'price-asc' | 'price-desc';

interface BestsellersSectionProps {
  activeCategory: FilterCategory;
  searchQuery: string;
  onCategoryChange: (category: FilterCategory) => void;
  onSearchQueryChange: (query: string) => void;
  onAddToCart: (product: Product) => void;
  onOpenQuickView: (product: Product) => void;
}

export function BestsellersSection({
  activeCategory,
  searchQuery,
  onCategoryChange,
  onSearchQueryChange,
  onAddToCart,
  onOpenQuickView,
}: BestsellersSectionProps) {
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [showAllInAllTab, setShowAllInAllTab] = useState(false);

  const tabListRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  useLayoutEffect(() => {
    const updateIndicator = () => {
      const activeEl = tabRefs.current[activeCategory];
      if (activeEl) {
        setPillStyle({
          left: activeEl.offsetLeft,
          width: activeEl.offsetWidth,
          ready: true,
        });
      }
    };
    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<FilterCategory, number> = {
      All: PRODUCTS.length,
      'Custom Gifts': 0,
      Wreaths: 0,
      'Candles & Scents': 0,
      'Wood Signs & Decor': 0,
      'Crochet & Accessories': 0,
      'Gift Cards': 0,
    };
    for (const item of PRODUCTS) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const filteredAndSorted = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === 'All' || product.category === activeCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      return (
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.description.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery) ||
        product.materialHighlight.toLowerCase().includes(normalizedQuery) ||
        product.materials.toLowerCase().includes(normalizedQuery)
      );
    });

    if (sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => a.basePrice - b.basePrice);
    }
    if (sortBy === 'price-desc') {
      return [...filtered].sort((a, b) => b.basePrice - a.basePrice);
    }
    return filtered;
  }, [activeCategory, searchQuery, sortBy]);

  const isDefaultAllView =
    activeCategory === 'All' &&
    searchQuery.trim() === '' &&
    sortBy === 'featured' &&
    !showAllInAllTab;

  const visibleProducts = isDefaultAllView
    ? filteredAndSorted.slice(0, 12)
    : filteredAndSorted;

  return (
    <section
      id="shop"
      className="scroll-mt-14 py-20 md:py-28 bg-[#FFFFFF] border-t border-[#111211]/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#1C3528] mb-2.5">
                Archive &amp; Objects
              </p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#111211]">
                The Collection
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {searchQuery.trim() !== '' && (
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#F2F1EE] text-xs font-medium text-[#111211]">
                  <Search className="w-3.5 h-3.5 text-[#1C3528]" aria-hidden="true" />
                  <span>“{searchQuery}”</span>
                  <button
                    type="button"
                    onClick={() => onSearchQueryChange('')}
                    aria-label="Clear search filter"
                    className="text-[#111211]/50 hover:text-[#111211] transition-colors duration-[600ms] ease-[var(--ease-luxury-hover)] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              <div className="relative">
                <ArrowDownUp
                  className="w-3.5 h-3.5 text-[#111211]/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="Sort products"
                  className="pl-9 pr-8 py-2.5 rounded-full bg-[#F8F8F6] border border-[#111211]/12 hover:border-[#111211]/30 text-xs font-medium text-[#111211] transition-[border-color,background-color] duration-[600ms] ease-[var(--ease-luxury-hover)] focus:outline-2 focus:outline-[#111211] cursor-pointer"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Horizontal Scrollable Filter Pills with Animated Sliding Active Indicator */}
        <div className="overflow-x-auto pb-2 mb-10">
          <div
            ref={tabListRef}
            role="tablist"
            aria-label="Filter products by category"
            className="relative inline-flex items-center gap-1.5 p-1.5 rounded-full bg-[#F8F8F6] border border-[#111211]/10"
          >
            {/* Sliding Active Pill Highlight */}
            {pillStyle.ready && (
              <span
                aria-hidden="true"
                style={{
                  transform: `translate3d(${pillStyle.left - 6}px, 0, 0)`,
                  width: `${pillStyle.width}px`,
                }}
                className="absolute top-1.5 bottom-1.5 left-1.5 rounded-full bg-[#111211] shadow-xs will-change-transform transition-[transform,width] duration-[600ms] ease-[var(--ease-luxury-hover)] pointer-events-none"
              />
            )}

            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab;
              return (
                <button
                  key={tab}
                  ref={(el) => {
                    tabRefs.current[tab] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    onCategoryChange(tab);
                    if (tab !== 'All') setShowAllInAllTab(false);
                  }}
                  className={`relative z-10 px-4 py-2 rounded-full text-xs font-medium transition-[color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-[#F8F8F6]'
                      : 'text-[#111211]/70 hover:text-[#111211]'
                  }`}
                >
                  <span>{tab}</span>
                  <span
                    className={`ml-1.5 font-mono-tech text-[11px] tabular-nums transition-colors duration-[600ms] ease-[var(--ease-luxury-hover)] ${
                      isActive ? 'text-[#C8A96A]' : 'text-[#111211]/45'
                    }`}
                  >
                    ({categoryCounts[tab]})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty State */}
        {visibleProducts.length === 0 ? (
          <div className="py-16 px-6 rounded-2xl bg-[#F8F8F6] border border-[#111211]/10 text-center">
            <p className="font-display text-2xl font-bold text-[#111211]">
              No matching objects
            </p>
            <p className="mt-2 text-sm text-[#111211]/65 max-w-md mx-auto">
              Clear your current filter to explore all 36 handcrafted pieces.
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchQueryChange('');
                onCategoryChange('All');
              }}
              className="mt-5 px-6 py-2.5 rounded-full bg-[#111211] hover:bg-[#1C3528] text-[#F8F8F6] text-xs font-semibold transition-[background-color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer"
            >
              View All 36 Pieces
            </button>
          </div>
        ) : (
          <>
            {/* Keyed on activeCategory+sortBy+searchQuery so switching tabs triggers staggered entrance */}
            <div
              key={`${activeCategory}-${sortBy}-${searchQuery}`}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-x-6 md:gap-y-10"
            >
              {visibleProducts.map((product, idx) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  staggerIndex={idx}
                  onQuickAdd={onAddToCart}
                  onOpenQuickView={onOpenQuickView}
                />
              ))}
            </div>

            {isDefaultAllView && filteredAndSorted.length > 12 && (
              <div className="mt-14 text-center">
                <button
                  type="button"
                  onClick={() => setShowAllInAllTab(true)}
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-[#111211] hover:bg-[#1C3528] text-[#F8F8F6] text-xs font-semibold uppercase tracking-[0.14em] transition-[background-color,transform,box-shadow] duration-[600ms] ease-[var(--ease-luxury-hover)] hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.97] cursor-pointer"
                >
                  View All {PRODUCTS.length} Handcrafted Pieces
                </button>
                <p className="mt-3 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#111211]/45 tabular-nums">
                  12 of {PRODUCTS.length} displayed
                </p>
              </div>
            )}

            {showAllInAllTab && activeCategory === 'All' && !searchQuery && (
              <div className="mt-12 text-center">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#111211]/50 tabular-nums">
                  Showing all {filteredAndSorted.length} pieces
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
