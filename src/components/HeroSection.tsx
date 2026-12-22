import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onOpenCustomOrder: () => void;
  onJumpToDoormats: () => void;
}

const MARQUEE_ITEMS = [
  'HANDCRAFTED IN COLUMBIA, MD',
  '24-HR LOCAL PICKUP',
  'CUSTOM PET PORTRAIT DOORMATS',
  'SMALL-BATCH SOY CANDLES',
  'ONE-OF-A-KIND CRAFT',
];

export function HeroSection({
  onOpenCustomOrder,
  onJumpToDoormats,
}: HeroSectionProps) {
  return (
    <section id="top" className="relative bg-[#111211] text-[#F8F8F6] overflow-hidden">
      {/* Subtle Radial Warm Spotlight Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_38%,rgba(200,169,106,0.16),transparent_58%),radial-gradient(ellipse_at_20%_80%,rgba(28,53,40,0.32),transparent_55%)]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 min-h-[calc(100vh-56px)] py-12 md:py-16 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Editorial Column with Masked Staggered Slide-Up */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden mb-6">
              <p
                style={{ animationDelay: '60ms' }}
                className="animate-hero-mask font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#C8A96A]"
              >
                COLUMBIA, MD • HANDCRAFTED OBJECTS
              </p>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[0.98] text-[#F8F8F6]">
              <span className="block overflow-hidden pb-1">
                <span
                  style={{ animationDelay: '140ms' }}
                  className="block animate-hero-mask"
                >
                  MODERN CRAFT FOR
                </span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span
                  style={{ animationDelay: '240ms' }}
                  className="block animate-hero-mask font-serif-accent italic font-normal text-[#C8A96A] tracking-normal"
                >
                  WARM SPACES.
                </span>
              </span>
            </h1>

            <div className="overflow-hidden mt-6">
              <p
                style={{ animationDelay: '340ms' }}
                className="animate-hero-mask text-base sm:text-lg text-white/70 max-w-xl leading-relaxed"
              >
                Custom pet portrait doormats, sculptural botanical wreaths, small-batch soy candles, and tactile crochet objects crafted for thoughtful homes.
              </p>
            </div>

            <div
              style={{ animationDelay: '430ms' }}
              className="animate-hero-mask mt-4 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#shop"
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#F8F8F6] hover:bg-[#C8A96A] text-[#111211] text-sm font-semibold transition-[background-color,color,transform,box-shadow] duration-[600ms] ease-[var(--ease-luxury-hover)] hover:-translate-y-0.5 active:scale-[0.97] whitespace-nowrap shrink-0"
              >
                <span>Shop Collection</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-[600ms] ease-[var(--ease-luxury-hover)] group-hover:translate-x-1.5"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={onOpenCustomOrder}
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/20 hover:border-[#C8A96A]/60 text-[#F8F8F6] text-sm font-semibold transition-[background-color,border-color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] hover:-translate-y-0.5 active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Commission Custom Piece
              </button>
            </div>
          </div>

          {/* Right Curated Architectural Showcase Card with Subtle Float & Gold Shimmer */}
          <div className="lg:col-span-5">
            <div className="animate-hero-float">
              <button
                type="button"
                onClick={onJumpToDoormats}
                className="group w-full text-left relative rounded-2xl bg-[#181A18] border border-white/12 hover:border-[#C8A96A]/65 p-3 shadow-2xl hover:shadow-[0_24px_60px_-15px_rgba(200,169,106,0.22)] overflow-hidden cursor-pointer will-change-transform transition-[transform,border-color,box-shadow] duration-[650ms] ease-[var(--ease-luxury-hover)] hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A96A]"
              >
                {/* Champagne-Gold Shimmer Sweep on Hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-full z-10 bg-gradient-to-r from-transparent via-[#C8A96A]/15 to-transparent rotate-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-[var(--ease-luxury-hover)]"
                />

                <div className="relative aspect-[4/4.3] rounded-xl overflow-hidden bg-[#1C1E1C]">
                  <img
                    src="/src/assets/images/custom_pet_doormat_1797595661211.jpg"
                    alt="Custom hand-illustrated pet portrait doormat on sunlit stone porch"
                    className="w-full h-full object-cover will-change-transform transition-transform duration-[850ms] ease-[var(--ease-luxury-hover)] group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#111211]/75 via-transparent to-transparent"
                  />

                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 px-4 py-2.5 rounded-full bg-[#111211]/85 backdrop-blur-md border border-white/15 group-hover:border-[#C8A96A]/50 transition-colors duration-[600ms] ease-[var(--ease-luxury-hover)]">
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#F8F8F6] truncate">
                      Custom Pet Doormats • From $70
                    </span>
                    <ArrowRight
                      className="w-3.5 h-3.5 text-[#C8A96A] group-hover:translate-x-1.5 transition-transform duration-[600ms] ease-[var(--ease-luxury-hover)] shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sleek Infinite Horizontal Marquee Strip (Pauses on Hover) */}
      <div className="marquee-wrapper bg-[#0C0D0C] border-y border-white/10 py-3.5 overflow-hidden">
        <div className="animate-marquee flex items-center">
          {[0, 1].map((dupIdx) => (
            <div
              key={dupIdx}
              aria-hidden={dupIdx === 1}
              className="flex items-center gap-8 pr-8 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-white/80 whitespace-nowrap"
            >
              {MARQUEE_ITEMS.map((item) => (
                <span key={`${dupIdx}-${item}`} className="inline-flex items-center gap-8">
                  <span>{item}</span>
                  <span className="text-[#C8A96A]" aria-hidden="true">
                    ✦
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
