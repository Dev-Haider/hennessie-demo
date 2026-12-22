import React, { useState } from 'react';
import { Check, Eye, Play, Plus } from 'lucide-react';
import type { Product } from '../data/storeData';
import { BotanicalMark } from './CraftIllustrations';

interface ProductCardProps {
  product: Product;
  staggerIndex: number;
  onQuickAdd: (product: Product) => void;
  onOpenQuickView: (product: Product) => void;
}

export function ProductCard({
  product,
  staggerIndex,
  onQuickAdd,
  onOpenQuickView,
}: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const badgeLabel = product.soldOut ? 'Sold Out' : product.badge;
  const hasVideo = Boolean(product.videos && product.videos.length > 0);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (product.soldOut) return;
    onQuickAdd(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1500);
  };

  return (
    <article
      style={{ animationDelay: `${Math.min(staggerIndex, 11) * 55}ms` }}
      className="animate-card-stagger group flex flex-col will-change-transform transition-transform duration-[650ms] ease-[var(--ease-luxury-hover)] hover:-translate-y-1.5"
    >
      {/* Peaceful Uncropped Square Studio Frame */}
      <div
        onClick={() => onOpenQuickView(product)}
        className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#F5F3EE] p-3 shadow-xs group-hover:shadow-[0_22px_44px_-16px_rgba(17,18,17,0.14)] transition-[box-shadow,transform] duration-[650ms] ease-[var(--ease-luxury-hover)] cursor-pointer"
      >
        {imgFailed ? (
          <div className="w-full h-full rounded-xl flex flex-col items-center justify-center p-4 text-center bg-[#F5F3EE]">
            <BotanicalMark className="w-9 h-9 text-[#1C3528] mb-2" />
            <span className="font-display text-sm font-medium text-[#111211]">
              {product.name}
            </span>
          </div>
        ) : (
          <img
            src={product.mainImage}
            alt={product.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-contain rounded-xl will-change-transform transition-transform duration-[850ms] ease-[var(--ease-luxury-hover)] group-hover:scale-[1.04]"
          />
        )}

        {/* Single Minimal Top-Left Pill Badge (only when relevant) */}
        {badgeLabel && (
          <span
            className={`absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full font-mono-tech text-[10px] uppercase tracking-[0.14em] font-medium pointer-events-none ${
              product.soldOut
                ? 'bg-[#111211] text-[#F8F8F6]'
                : 'bg-[#FFFFFF]/92 backdrop-blur-xs text-[#111211]'
            }`}
          >
            {badgeLabel}
          </span>
        )}

        {/* Sleek Top-Right Video Badge for 8 Video-Enabled Products */}
        {hasVideo && (
          <span className="absolute top-3 right-3 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#111211]/82 backdrop-blur-xs text-[#F8F8F6] font-mono-tech text-[10px] uppercase tracking-[0.12em] font-medium pointer-events-none shadow-xs">
            <Play className="w-2.5 h-2.5 fill-[#C8A96A] text-[#C8A96A]" aria-hidden="true" />
            <span>Video</span>
          </span>
        )}

        {/* Desktop Dark Frosted Quick Action Bar with 75ms Hover-Intent Delay */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="hidden md:flex absolute inset-x-3 bottom-3 z-10 items-center gap-2 p-1.5 rounded-xl backdrop-blur-md bg-[#111211]/88 border border-white/12 shadow-xl translate-y-3 opacity-0 delay-0 group-hover:delay-[75ms] group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 transition-[transform,opacity] duration-[650ms] ease-[var(--ease-luxury-hover)]"
        >
          <button
            type="button"
            disabled={product.soldOut}
            onClick={handleQuickAdd}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-[background-color,color,transform,box-shadow] duration-[600ms] ease-[var(--ease-luxury-hover)] hover:-translate-y-0.5 active:scale-[0.97] whitespace-nowrap ${
              product.soldOut
                ? 'bg-white/10 text-white/40 cursor-not-allowed'
                : justAdded
                ? 'bg-[#C8A96A] text-[#111211] animate-added-pop cursor-pointer'
                : 'bg-[#F8F8F6] hover:bg-[#C8A96A] text-[#111211] cursor-pointer'
            }`}
          >
            {product.soldOut ? (
              <span>Sold Out</span>
            ) : justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Added ✓</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Quick Add</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onOpenQuickView(product)}
            aria-label={`View details for ${product.name}`}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-[#F8F8F6] transition-[background-color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] active:scale-[0.97] cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile Clean + Button */}
        {!product.soldOut && (
          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={`Quick add ${product.name} to bag`}
            className={`md:hidden absolute bottom-2.5 right-2.5 z-10 w-9 h-9 rounded-full shadow-md flex items-center justify-center transition-[background-color,color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] cursor-pointer active:scale-[0.93] ${
              justAdded
                ? 'bg-[#C8A96A] text-[#111211] animate-added-pop'
                : 'bg-[#111211]/90 text-[#F8F8F6]'
            }`}
          >
            {justAdded ? (
              <Check className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Plus className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      {/* Crisp Gallery Caption */}
      <div className="pt-3.5 px-1 flex flex-col flex-1">
        <h3 className="font-display text-sm sm:text-base font-semibold tracking-tight text-[#111211] leading-snug line-clamp-2">
          <button
            type="button"
            onClick={() => onOpenQuickView(product)}
            className="text-left hover:text-[#1C3528] transition-colors duration-[600ms] ease-[var(--ease-luxury-hover)] cursor-pointer"
          >
            {product.name}
          </button>
        </h3>

        <p className="mt-1 text-xs text-[#111211]/55 truncate">
          {product.materialHighlight}
        </p>

        <div className="mt-1.5 flex items-center justify-between gap-2">
          <span className="font-mono-tech text-xs sm:text-sm font-medium text-[#111211] tabular-nums">
            {product.priceLabel}
          </span>
          {justAdded && (
            <span className="md:hidden font-mono-tech text-[10px] uppercase tracking-wider text-[#1C3528] font-semibold animate-added-pop">
              Added ✓
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
