import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Heart,
  Image as ImageIcon,
  MapPin,
  Minus,
  Play,
  Plus,
  Ruler,
  Sparkles,
} from 'lucide-react';
import { PRODUCTS, type Product, type ProductVariant } from '../data/storeData';
import { ProductCard } from './ProductCard';

interface ProductDetailViewProps {
  product: Product;
  onBackToShop: () => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, quantity: number, variant?: ProductVariant) => void;
  onStartCustomForProduct: (productName: string) => void;
}

export function ProductDetailView({
  product,
  onBackToShop,
  onSelectProduct,
  onAddToCart,
  onStartCustomForProduct,
}: ProductDetailViewProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    product.variants[0]?.id ?? ''
  );
  const [activeMedia, setActiveMedia] = useState<'photo' | number>('photo');
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const addedTimerRef = useRef<number | null>(null);

  const stopActiveVideo = () => {
    const vidEl = videoRef.current;
    if (vidEl) {
      vidEl.pause();
      vidEl.currentTime = 0;
    }
  };

  useEffect(() => {
    stopActiveVideo();
    setSelectedVariantId(product.variants[0]?.id ?? '');
    setActiveMedia('photo');
    setQuantity(1);
    setJustAdded(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product.id, product.variants]);

  // Ensure any playing video cleanly pauses and resets when switching media or unmounting PDP
  useEffect(() => {
    return () => {
      stopActiveVideo();
    };
  }, [activeMedia, product.id]);

  useEffect(() => {
    return () => {
      if (addedTimerRef.current !== null) {
        window.clearTimeout(addedTimerRef.current);
      }
    };
  }, []);

  const handleSelectMedia = (nextMedia: 'photo' | number) => {
    if (nextMedia !== activeMedia) {
      stopActiveVideo();
      setActiveMedia(nextMedia);
    }
  };

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const activePrice = selectedVariant?.price ?? product.basePrice;
  const isUnavailable = Boolean(product.soldOut || selectedVariant?.soldOut);
  const videos = product.videos ?? [];
  const activeVideo =
    typeof activeMedia === 'number' ? videos[activeMedia] ?? null : null;

  const relatedProducts = useMemo(() => {
    const sameCategory = PRODUCTS.filter(
      (p) => p.id !== product.id && p.category === product.category
    );
    const others = PRODUCTS.filter(
      (p) => p.id !== product.id && p.category !== product.category
    );
    return [...sameCategory, ...others].slice(0, 4);
  }, [product.id, product.category]);

  const handleAdd = () => {
    if (isUnavailable) return;
    onAddToCart(product, quantity, selectedVariant);
    setJustAdded(true);
    if (addedTimerRef.current !== null) {
      window.clearTimeout(addedTimerRef.current);
    }
    addedTimerRef.current = window.setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <article className="bg-[#F8F8F6] text-[#111211]">
      {/* Breadcrumb Bar with Airy Breathing Room Below Sticky 56px Header */}
      <div className="border-b border-[#111211]/10 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-4 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToShop}
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#111211] hover:text-[#1C3528] transition-[color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer"
          >
            <ArrowLeft
              className="w-4 h-4 transition-transform duration-[600ms] ease-[var(--ease-luxury-hover)] group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span>Back to Shop</span>
          </button>

          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#111211]/55 truncate"
          >
            <button
              type="button"
              onClick={onBackToShop}
              className="hover:text-[#111211] transition-colors duration-[600ms] ease-[var(--ease-luxury-hover)] cursor-pointer"
            >
              Shop
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#1C3528]">{product.category}</span>
            <span aria-hidden="true" className="hidden sm:inline">/</span>
            <span className="hidden sm:inline text-[#111211] truncate max-w-[240px]">
              {product.name}
            </span>
          </nav>
        </div>
      </div>

      {/* Main 2-Column Full Product Detail Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-8 md:pt-12 pb-16 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT COLUMN (Sticky Peaceful Uncropped Square Frame + Photo/Video Switchers) */}
          <div className="lg:col-span-6 lg:sticky lg:top-20 space-y-4">
            <div className="relative aspect-square w-full rounded-2xl bg-[#F5F3EE] p-4 sm:p-6 overflow-hidden shadow-xs">
              {activeVideo ? (
                <video
                  ref={videoRef}
                  key={`video-${activeMedia}-${activeVideo.mp4}`}
                  src={activeVideo.mp4}
                  poster={activeVideo.poster}
                  controls
                  playsInline
                  loop
                  className="animate-media-fade w-full h-full object-contain rounded-xl bg-[#111211]"
                />
              ) : (
                <img
                  key={`photo-${product.id}`}
                  src={product.mainImage}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="animate-media-fade w-full h-full object-contain rounded-xl"
                />
              )}

              {product.badge && (
                <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-[#FFFFFF]/92 backdrop-blur-xs font-mono-tech text-[10px] uppercase tracking-[0.14em] font-semibold text-[#111211]">
                  {product.badge}
                </span>
              )}
            </div>

            {/* Smooth Media Switcher Pills for Video-Enabled Products */}
            {videos.length > 0 && (
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleSelectMedia('photo')}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold border transition-[background-color,color,border-color,transform,box-shadow] duration-[600ms] ease-[var(--ease-luxury-hover)] hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer ${
                    activeMedia === 'photo'
                      ? 'bg-[#111211] text-[#F8F8F6] border-[#111211] shadow-xs'
                      : 'bg-[#FFFFFF] text-[#111211] border-[#111211]/15 hover:border-[#111211]/40'
                  }`}
                >
                  <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Product Photo</span>
                </button>

                {videos.map((vid, idx) => {
                  const isVidActive = activeMedia === idx;
                  const labelText =
                    videos.length === 1
                      ? 'Watch Product Video'
                      : `Watch Video ${idx + 1}`;
                  return (
                    <button
                      key={vid.mp4}
                      type="button"
                      onClick={() => handleSelectMedia(idx)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold border transition-[background-color,color,border-color,transform,box-shadow] duration-[600ms] ease-[var(--ease-luxury-hover)] hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer ${
                        isVidActive
                          ? 'bg-[#111211] text-[#C8A96A] border-[#111211] shadow-xs'
                          : 'bg-[#FFFFFF] text-[#111211] border-[#111211]/15 hover:border-[#111211]/40'
                      }`}
                    >
                      <Play
                        className={`w-3.5 h-3.5 ${
                          isVidActive ? 'fill-[#C8A96A]' : 'fill-[#1C3528] text-[#1C3528]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{labelText}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* RIGHT COLUMN (Full Natural Page Flow Details, Variant Pricing & Add to Bag) */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#1C3528] font-medium">
                  {product.category}
                </span>
                {isUnavailable && (
                  <>
                    <span aria-hidden="true" className="text-[#111211]/30">•</span>
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#8C2F1B] font-semibold">
                      Currently Sold Out
                    </span>
                  </>
                )}
              </div>

              <h1 className="mt-2.5 font-display text-3xl sm:text-4xl lg:text-[40px] font-bold tracking-tight text-[#111211] leading-[1.08]">
                {product.name}
              </h1>

              <div className="mt-4 flex flex-wrap items-baseline gap-3">
                <span className="font-mono-tech text-2xl sm:text-3xl font-semibold text-[#111211] tabular-nums">
                  ${activePrice.toFixed(2)}
                </span>
                {product.variants.length > 1 && (
                  <span className="font-mono-tech text-xs text-[#111211]/50 tabular-nums">
                    Range: {product.priceLabel}
                  </span>
                )}
              </div>
            </div>

            {/* Interactive Variant / Option Selector Pills */}
            {product.variants.length > 0 && (
              <div className="pt-6 border-t border-[#111211]/10">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#111211]/60">
                    Choose Option
                  </span>
                  {selectedVariant && (
                    <span className="text-xs font-semibold text-[#1C3528] truncate">
                      {selectedVariant.label}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => {
                    const isSelected = selectedVariant?.id === variant.id;
                    const variantDisabled = Boolean(product.soldOut || variant.soldOut);
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        disabled={variantDisabled}
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium border transition-[background-color,color,border-color,transform,box-shadow] duration-[600ms] ease-[var(--ease-luxury-hover)] flex items-center gap-2 ${
                          variantDisabled
                            ? 'bg-[#F2F1EE] text-[#111211]/40 border-[#111211]/10 cursor-not-allowed line-through'
                            : isSelected
                            ? 'bg-[#111211] text-[#F8F8F6] border-[#111211] shadow-xs -translate-y-0.5 cursor-pointer'
                            : 'bg-[#FFFFFF] text-[#111211] border-[#111211]/15 hover:border-[#111211]/45 hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer'
                        }`}
                      >
                        <span>{variant.label}</span>
                        <span
                          className={`font-mono-tech text-xs tabular-nums ${
                            variantDisabled
                              ? 'text-[#111211]/35'
                              : isSelected
                              ? 'text-[#C8A96A]'
                              : 'text-[#111211]/55'
                          }`}
                        >
                          ${variant.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity + Primary Full-Width Add to Bag CTA + Local Pickup Note */}
            <div className="pt-6 border-t border-[#111211]/10 space-y-3.5">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="inline-flex items-center justify-between sm:justify-start rounded-full border border-[#111211]/15 bg-[#FFFFFF] px-1">
                  <button
                    type="button"
                    disabled={isUnavailable}
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-11 h-12 flex items-center justify-center text-[#111211]/75 hover:text-[#111211] disabled:opacity-40 transition-[color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] active:scale-[0.92] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-mono-tech text-sm font-semibold tabular-nums text-[#111211]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    disabled={isUnavailable}
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-11 h-12 flex items-center justify-center text-[#111211]/75 hover:text-[#111211] disabled:opacity-40 transition-[color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] active:scale-[0.92] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={isUnavailable}
                  onClick={handleAdd}
                  className={`flex-1 py-4 px-7 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-[background-color,color,transform,box-shadow] duration-[600ms] ease-[var(--ease-luxury-hover)] ${
                    isUnavailable
                      ? 'bg-[#111211]/10 text-[#111211]/40 cursor-not-allowed'
                      : justAdded
                      ? 'bg-[#C8A96A] text-[#111211] animate-added-pop cursor-pointer'
                      : 'bg-[#111211] hover:bg-[#1C3528] text-[#F8F8F6] hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer shadow-md'
                  }`}
                >
                  {isUnavailable ? (
                    <span>Sold Out</span>
                  ) : justAdded ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      <span>
                        Add to Bag — ${(activePrice * quantity).toFixed(2)}
                      </span>
                    </>
                  )}
                </button>
              </div>

              {product.isCustom && product.customOptionName && (
                <button
                  type="button"
                  onClick={() => onStartCustomForProduct(product.customOptionName!)}
                  className="group w-full py-3 px-5 rounded-full border border-[#111211]/15 bg-[#FFFFFF] hover:bg-[#F2F1EE] text-xs font-semibold uppercase tracking-[0.12em] text-[#111211] transition-[background-color,border-color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>Request Custom Personalization Details</span>
                  <span className="transition-transform duration-[600ms] ease-[var(--ease-luxury-hover)] group-hover:translate-x-1.5">
                    →
                  </span>
                </button>
              )}

              <div className="px-4 py-3 rounded-xl bg-[#FFFFFF] border border-[#111211]/10 flex items-center gap-2.5 text-xs sm:text-sm text-[#111211]/75">
                <MapPin className="w-4 h-4 text-[#1C3528] shrink-0" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-[#111211]">
                    Free 24-Hr Local Pickup in Columbia, MD
                  </strong>{' '}
                  or tracked US delivery
                </span>
              </div>
            </div>

            {/* 1. Overview */}
            <section className="pt-6 border-t border-[#111211]/10">
              <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#1C3528] mb-2.5">
                Overview
              </h2>
              <p className="text-base leading-relaxed text-[#111211]/80">
                {product.description}
              </p>
            </section>

            {/* 2. Product Details & Features */}
            <section className="pt-6 border-t border-[#111211]/10">
              <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#1C3528] mb-3 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Product Details &amp; Features</span>
              </h2>
              <ul className="space-y-2.5">
                {product.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-3 text-sm sm:text-base text-[#111211]/80 leading-relaxed"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#C8A96A] shrink-0"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 3. Perfect For */}
            <section className="pt-6 border-t border-[#111211]/10">
              <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#1C3528] mb-3">
                Perfect For
              </h2>
              <div className="flex flex-wrap gap-2">
                {product.perfectFor.map((useCase) => (
                  <span
                    key={useCase}
                    className="px-3.5 py-2 rounded-full bg-[#FFFFFF] border border-[#111211]/12 text-xs sm:text-sm font-medium text-[#111211]/85"
                  >
                    {useCase}
                  </span>
                ))}
              </div>
            </section>

            {/* 4. Size & Dimensions */}
            <section className="pt-6 border-t border-[#111211]/10">
              <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#1C3528] mb-2.5 flex items-center gap-1.5">
                <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Size &amp; Dimensions</span>
              </h2>
              <p className="text-sm sm:text-base font-semibold text-[#111211]">
                {product.sizeDetail}
              </p>
              <p className="mt-1.5 text-sm text-[#111211]/65 leading-relaxed">
                Materials: {product.materials}
              </p>
            </section>

            {/* 5. Handmade With Care */}
            <section className="pt-6 border-t border-[#111211]/10">
              <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#1C3528] mb-2.5 flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Handmade With Care</span>
              </h2>
              <p className="text-sm sm:text-base text-[#111211]/80 leading-relaxed">
                {product.handmadeCare}
              </p>
            </section>
          </div>
        </div>

        {/* YOU MAY ALSO LIKE (4 Complementary Products) */}
        <section className="mt-20 pt-14 border-t border-[#111211]/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#1C3528] mb-2">
                Curated Pairings
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111211]">
                You May Also Like
              </h2>
            </div>

            <button
              type="button"
              onClick={onBackToShop}
              className="group inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase tracking-[0.16em] text-[#111211] hover:text-[#1C3528] underline underline-offset-4 transition-colors duration-[600ms] ease-[var(--ease-luxury-hover)] cursor-pointer self-start sm:self-end"
            >
              <span>Browse All 36 Pieces</span>
              <span className="transition-transform duration-[600ms] ease-[var(--ease-luxury-hover)] group-hover:translate-x-1.5">
                →
              </span>
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map((item, idx) => (
              <ProductCard
                key={item.id}
                product={item}
                staggerIndex={idx}
                onQuickAdd={(p) => onAddToCart(p, 1)}
                onOpenQuickView={(p) => onSelectProduct(p)}
              />
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
