import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Eye, Plus } from 'lucide-react';
import { PRODUCTS, type Product } from '../data/storeData';

interface LiquidWaveShowcaseProps {
  onOpenProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

interface ShowcaseSlide {
  id: string;
  productId: string;
  bgColor: string;
  textColor: string;
  eyebrow: string;
  topDescription: string;
  topWord: string;
  bottomWord: string;
  bottomTagline: string;
  image: string;
}

const SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    id: 'slide-doormat',
    productId: 'custom-pet-portrait-doormat',
    bgColor: '#F3D5C8',
    textColor: '#8C2F1B',
    eyebrow: 'SIGNATURE CUSTOM • FROM $70',
    topDescription:
      '100% heavy-duty coco coir custom-illustrated from your pet’s photo with waterproof outdoor sealant.',
    topWord: 'PORTRAIT',
    bottomWord: 'DOORMAT',
    bottomTagline:
      'Hand-painted in Columbia, MD • Pre-paint digital proof within 48 hours',
    image:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/12.png?v=1788214858&width=1200',
  },
  {
    id: 'slide-wreath',
    productId: 'wreath-wooden-hoop-pocket',
    bgColor: '#D7E2D4',
    textColor: '#1D3B2A',
    eyebrow: 'HANDMADE DECOR • FROM $38',
    topDescription:
      'Minimalist 12-inch wooden hoop frame featuring a tailored pocket for crocheted blooms & greenery.',
    topWord: 'BOTANICAL',
    bottomWord: 'WREATH',
    bottomTagline:
      'Ready to hang year-round • Custom seasonal floral palettes available',
    image:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/4AFCFD68-1D96-4F52-A69F-57ABA0868B2C.jpg?v=1783648742&width=1200',
  },
  {
    id: 'slide-candles',
    productId: 'candles-small-batch',
    bgColor: '#F5D66B',
    textColor: '#7A3412',
    eyebrow: '5 OZ NATURAL SOY • $15',
    topDescription:
      'Hand-poured small-batch 100% natural soy wax with cotton wicks and clean seasonal botanical scents.',
    topWord: 'GOLDEN',
    bottomWord: 'CANDLES',
    bottomTagline:
      'Clean ~35-hour slow burn • Poured by hand in Columbia, Maryland',
    image:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/IMG_0118.jpg?v=1795361255&width=1200',
  },
  {
    id: 'slide-roses',
    productId: 'forever-roses',
    bgColor: '#E88AA0',
    textColor: '#6E162B',
    eyebrow: 'HAND-CROCHETED KEEPSAKE • FROM $15',
    topDescription:
      'Sculpted petal-by-petal from soft yarn on wrapped floral stems crafted never to wilt or fade.',
    topWord: 'FOREVER',
    bottomWord: 'ROSES',
    bottomTagline:
      'Available as a single stem, set of 3, or heirloom bouquet of 6',
    image:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/DF0B6CAE-5753-4DA2-8FB7-CCDB621FD61F.jpg?v=1770434245&width=1200',
  },
  {
    id: 'slide-shell',
    productId: 'decoupage-shell-trinket-dishes',
    bgColor: '#C9DFE8',
    textColor: '#163B50',
    eyebrow: 'ASSATEAGUE OYSTER SHELL • FROM $22',
    topDescription:
      'Real oyster shells hand-gathered on Assateague Island, finished with decoupage art & gold rim trim.',
    topWord: 'COASTAL',
    bottomWord: 'SHELL DISH',
    bottomTagline:
      'One-of-a-kind Maryland ring & bedside keepsake dishes',
    image:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/Photoroom-20261122-101244.png?v=1795360483&width=1200',
  },
  {
    id: 'slide-simmer',
    productId: 'simmer-scents',
    bgColor: '#E5B887',
    textColor: '#5B2314',
    eyebrow: 'STOVETOP BOTANICALS • $15',
    topDescription:
      'Dehydrated apple, citrus slices, whole cinnamon sticks, star anise & cloves for warm stovetop simmering.',
    topWord: 'SIMMER',
    bottomWord: 'SCENTS',
    bottomTagline:
      'Reusable up to 3 simmers • Cinnamon + Spice, Apple Cider & Golden Light',
    image:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/Photoroom_20261124_154613.png?v=1795553190&width=1200',
  },
];

const TRANSITION_DURATION_MS = 950;
const SVG_WIDTH = 1440;
const SVG_HEIGHT = 1000;

/**
 * Evaluates cubic-bezier(0.65, 0, 0.35, 1) at normalized time x in [0, 1].
 */
function cubicBezierPour(x: number): number {
  const p1x = 0.65;
  const p1y = 0.0;
  const p2x = 0.35;
  const p2y = 1.0;

  const sampleCurveX = (t: number) =>
    (1 - 3 * p2x + 3 * p1x) * t * t * t +
    (3 * p2x - 6 * p1x) * t * t +
    3 * p1x * t;
  const sampleCurveY = (t: number) =>
    (1 - 3 * p2y + 3 * p1y) * t * t * t +
    (3 * p2y - 6 * p1y) * t * t +
    3 * p1y * t;
  const sampleDerivativeX = (t: number) =>
    3 * (1 - 3 * p2x + 3 * p1x) * t * t +
    2 * (3 * p2x - 6 * p1x) * t +
    3 * p1x;

  let t = x;
  for (let i = 0; i < 6; i++) {
    const err = sampleCurveX(t) - x;
    const d = sampleDerivativeX(t);
    if (Math.abs(err) < 1e-4 || Math.abs(d) < 1e-6) break;
    t = Math.max(0, Math.min(1, t - err / d));
  }
  return sampleCurveY(t);
}

function buildLiquidWavePath(rawT: number, seed: number): string {
  const eased = cubicBezierPour(Math.max(0, Math.min(1, rawT)));
  const baseY = -220 + eased * 1460;
  const crestAmp = Math.sin(Math.PI * rawT);

  const segments = 10;
  const points: { x: number; y: number }[] = [];

  for (let i = 0; i <= segments; i++) {
    const ratio = i / segments;
    const x = ratio * SVG_WIDTH;
    const waveA = Math.sin(ratio * Math.PI * 3.2 + seed * 1.4 + eased * 3.2) * 100;
    const waveB = Math.cos(ratio * Math.PI * 5.6 - seed * 0.9 - eased * 4.4) * 55;
    const waveC = Math.sin(ratio * Math.PI * 8.1 + eased * 5.5) * 26;
    const y = baseY + crestAmp * (waveA + waveB + waveC);
    points.push({ x, y });
  }

  let d = `M 0 0 L ${SVG_WIDTH} 0 L ${SVG_WIDTH} ${points[points.length - 1].y.toFixed(1)} `;

  for (let i = points.length - 1; i > 0; i--) {
    const curr = points[i];
    const prev = points[i - 1];
    const midX = ((curr.x + prev.x) / 2).toFixed(1);
    const midY = ((curr.y + prev.y) / 2).toFixed(1);
    d += `Q ${curr.x.toFixed(1)} ${curr.y.toFixed(1)} ${midX} ${midY} `;
  }

  d += `L 0 ${points[0].y.toFixed(1)} Z`;
  return d;
}

function wrapIndex(index: number, length: number): number {
  return ((index % length) + length) % length;
}

export function LiquidWaveShowcase({
  onOpenProduct,
  onQuickAdd,
}: LiquidWaveShowcaseProps) {
  const total = SHOWCASE_SLIDES.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [textIndex, setTextIndex] = useState(0);
  const [textPhase, setTextPhase] = useState<'visible' | 'out' | 'in'>('visible');

  const [isTransitioning, setIsTransitioning] = useState(false);
  const [incomingBgColor, setIncomingBgColor] = useState(SHOWCASE_SLIDES[0].bgColor);
  const [slideDir, setSlideDir] = useState<-1 | 0 | 1>(0);
  const [trackAnimate, setTrackAnimate] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(1280);
  const [justAddedSlideId, setJustAddedSlideId] = useState<string | null>(null);

  const wavePathRef = useRef<SVGPathElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const swapTimerRef = useRef<number | null>(null);
  const finishTimerRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    const updateWidth = () => setViewportWidth(window.innerWidth);
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (swapTimerRef.current !== null) clearTimeout(swapTimerRef.current);
      if (finishTimerRef.current !== null) clearTimeout(finishTimerRef.current);
    };
  }, []);

  const triggerSlide = useCallback(
    (direction: -1 | 1) => {
      if (isTransitioning) return;

      const targetIndex = wrapIndex(activeIndex + direction, total);
      const nextSlide = SHOWCASE_SLIDES[targetIndex];
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReduced) {
        setActiveIndex(targetIndex);
        setTextIndex(targetIndex);
        setTextPhase('visible');
        return;
      }

      setIsTransitioning(true);
      setIncomingBgColor(nextSlide.bgColor);
      setTextPhase('out');

      setTrackAnimate(false);
      setSlideDir(0);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTrackAnimate(true);
          setSlideDir(direction);
        });
      });

      const seed = targetIndex + 1.35;
      const startTime = performance.now();

      const stepWave = (now: number) => {
        const elapsed = now - startTime;
        const rawT = Math.min(1, elapsed / TRANSITION_DURATION_MS);
        if (wavePathRef.current) {
          wavePathRef.current.setAttribute('d', buildLiquidWavePath(rawT, seed));
        }
        if (rawT < 1) {
          rafRef.current = requestAnimationFrame(stepWave);
        }
      };

      if (wavePathRef.current) {
        wavePathRef.current.setAttribute('d', buildLiquidWavePath(0, seed));
      }
      rafRef.current = requestAnimationFrame(stepWave);

      swapTimerRef.current = window.setTimeout(() => {
        setTextIndex(targetIndex);
        setTextPhase('in');
      }, 500);

      finishTimerRef.current = window.setTimeout(() => {
        if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
        setTrackAnimate(false);
        setSlideDir(0);
        setActiveIndex(targetIndex);
        setTextPhase('visible');
        setIsTransitioning(false);
      }, TRANSITION_DURATION_MS);
    },
    [activeIndex, isTransitioning, total]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      triggerSlide(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      triggerSlide(-1);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(diff) > 40) {
      triggerSlide(diff < 0 ? 1 : -1);
    }
  };

  const settledSlide = SHOWCASE_SLIDES[activeIndex];
  const displaySlide = SHOWCASE_SLIDES[textIndex];
  const displayProduct =
    PRODUCTS.find((p) => p.id === displaySlide.productId) ?? PRODUCTS[0];

  const slots = [-2, -1, 0, 1, 2].map((offset) => ({
    offset,
    slide: SHOWCASE_SLIDES[wrapIndex(activeIndex + offset, total)],
  }));

  // Balanced studio card proportions (`aspect-square` / studio rectangle) with peaceful object-contain visibility
  const cardWidthPx =
    viewportWidth < 640 ? 260 : viewportWidth < 768 ? 310 : 350;
  const stridePx =
    viewportWidth < 640
      ? 330
      : viewportWidth < 768
      ? 430
      : Math.max(500, Math.round(viewportWidth * 0.43));
  const trackShiftPx = -slideDir * stridePx;

  const handleQuickAddClick = () => {
    onQuickAdd(displayProduct);
    setJustAddedSlideId(displaySlide.id);
    window.setTimeout(() => {
      setJustAddedSlideId((curr) => (curr === displaySlide.id ? null : curr));
    }, 1500);
  };

  const isTextHidden = textPhase === 'out';
  const isTextEntering = textPhase === 'in';
  const isJustAdded = justAddedSlideId === displaySlide.id;

  return (
    <section
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-label="Signature Product Showcase"
      style={{ backgroundColor: settledSlide.bgColor }}
      className="min-h-[calc(100vh-56px)] relative overflow-hidden flex flex-col justify-center items-center pt-20 md:pt-24 pb-12 focus:outline-none select-none"
    >
      {/* Layer z-20: Organic SVG Liquid Wave Pour Curtain (900ms cubic-bezier(0.65, 0, 0.35, 1)) */}
      {isTransitioning && (
        <svg
          viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none z-20"
        >
          <path ref={wavePathRef} fill={incomingBgColor} d="M 0 0 L 1440 0 L 1440 0 L 0 0 Z" />
        </svg>
      )}

      {/* Stage Content Wrapper — Scaled to Fit Cleanly Within Standard Laptop Viewport */}
      <div className="relative w-full flex flex-col items-center">
        {/* TOP BLOCK */}
        <div
          style={{ color: displaySlide.textColor }}
          className={`relative z-30 w-full max-w-2xl mx-auto px-6 text-center transition-[opacity,transform] ${
            isTextHidden
              ? 'opacity-0 scale-[0.97] -translate-y-1.5 duration-300 ease-[var(--ease-in-out-silk)]'
              : isTextEntering
              ? 'opacity-100 scale-100 translate-y-0 duration-500 ease-[var(--ease-out-expo)]'
              : 'opacity-100 scale-100 translate-y-0 duration-400 ease-[var(--ease-out-expo)]'
          }`}
        >
          <p className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.18em] font-semibold">
            {displaySlide.eyebrow}
          </p>
          <p className="mt-1.5 max-w-md mx-auto text-xs font-medium leading-relaxed opacity-85 line-clamp-2">
            {displaySlide.topDescription}
          </p>
          <h2 className="mt-3 mb-3.5 font-condensed uppercase text-4xl sm:text-5xl md:text-6xl lg:text-[72px] leading-[0.92] tracking-tight break-words">
            {displaySlide.topWord}
          </h2>
        </div>

        {/* CENTER HORIZONTAL STUDIO MEDIA STRIP (Uncropped object-contain on soft #FAF9F6) */}
        <div className="relative w-full h-[230px] sm:h-[260px] md:h-[280px] z-[25]">
          <div
            style={{
              transform: `translate3d(${trackShiftPx}px, 0, 0)`,
              transition: trackAnimate
                ? `transform ${TRANSITION_DURATION_MS}ms cubic-bezier(0.65, 0, 0.35, 1)`
                : 'none',
            }}
            className="absolute inset-0 will-change-transform"
          >
            {slots.map(({ offset, slide }) => {
              const offsetPx = offset * stridePx - cardWidthPx / 2;
              const isLeftPeek = offset === -1;
              const isRightPeek = offset === 1;
              const isCenter = offset === 0;

              return (
                <div
                  key={`${offset}-${slide.id}`}
                  style={{
                    width: `${cardWidthPx}px`,
                    left: `calc(50% + ${offsetPx}px)`,
                  }}
                  onClick={() => {
                    if (isLeftPeek) triggerSlide(-1);
                    else if (isRightPeek) triggerSlide(1);
                    else if (isCenter && !isTransitioning) onOpenProduct(displayProduct);
                  }}
                  role={isLeftPeek || isRightPeek || isCenter ? 'button' : undefined}
                  tabIndex={isLeftPeek || isRightPeek || isCenter ? 0 : -1}
                  aria-label={
                    isLeftPeek
                      ? `Previous showcase item: ${slide.topWord} ${slide.bottomWord}`
                      : isRightPeek
                      ? `Next showcase item: ${slide.topWord} ${slide.bottomWord}`
                      : isCenter
                      ? `View details for ${displayProduct.name}`
                      : undefined
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      if (isLeftPeek) triggerSlide(-1);
                      else if (isRightPeek) triggerSlide(1);
                      else if (isCenter && !isTransitioning) onOpenProduct(displayProduct);
                    }
                  }}
                  className={`group absolute top-0 h-full bg-[#FAF9F6] rounded-2xl p-3 sm:p-4 overflow-hidden will-change-transform transition-[transform,opacity,box-shadow] duration-[650ms] ease-[var(--ease-luxury-hover)] ${
                    isCenter
                      ? 'shadow-xl cursor-pointer hover:scale-[1.03] hover:shadow-2xl'
                      : isLeftPeek || isRightPeek
                      ? 'shadow-lg opacity-90 hover:opacity-100 hover:scale-[1.03] cursor-pointer'
                      : 'shadow-md pointer-events-none opacity-80'
                  }`}
                >
                  <img
                    src={slide.image}
                    alt={`${slide.topWord} ${slide.bottomWord}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain rounded-xl will-change-transform transition-transform duration-[850ms] ease-[var(--ease-luxury-hover)] group-hover:scale-[1.04]"
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* BOTTOM BLOCK */}
        <div
          style={{ color: displaySlide.textColor }}
          className={`relative z-30 w-full max-w-xl mx-auto px-6 text-center transition-[opacity,transform] ${
            isTextHidden
              ? 'opacity-0 scale-[0.97] translate-y-1.5 duration-300 ease-[var(--ease-in-out-silk)]'
              : isTextEntering
              ? 'opacity-100 scale-100 translate-y-0 duration-500 ease-[var(--ease-out-expo)]'
              : 'opacity-100 scale-100 translate-y-0 duration-400 ease-[var(--ease-out-expo)]'
          }`}
        >
          <h3 className="mt-3.5 font-condensed uppercase text-4xl sm:text-5xl md:text-6xl lg:text-[72px] leading-[0.92] tracking-tight break-words">
            {displaySlide.bottomWord}
          </h3>

          <p className="mt-2.5 max-w-md mx-auto text-xs font-medium leading-relaxed opacity-85">
            {displaySlide.bottomTagline}
          </p>

          {/* Action Pill Buttons & Prev/Next Slide Counter */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenProduct(displayProduct)}
              style={{
                borderColor: `${displaySlide.textColor}45`,
                color: displaySlide.textColor,
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border bg-white/45 hover:bg-white/80 backdrop-blur-xs text-xs font-semibold tracking-wide transition-[background-color,border-color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              <span>View Product</span>
            </button>

            <button
              type="button"
              onClick={handleQuickAddClick}
              style={{
                backgroundColor: displaySlide.textColor,
                color: '#FFFFFF',
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold tracking-wide shadow-sm hover:opacity-90 transition-[opacity,transform,box-shadow] duration-[600ms] ease-[var(--ease-luxury-hover)] hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer"
            >
              {isJustAdded ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Added to Bag</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add to Bag — ${displayProduct.basePrice}</span>
                </>
              )}
            </button>

            <div
              style={{
                borderColor: `${displaySlide.textColor}35`,
                color: displaySlide.textColor,
              }}
              className="inline-flex items-center gap-1 rounded-full border bg-white/40 backdrop-blur-xs p-1"
            >
              <button
                type="button"
                disabled={isTransitioning}
                onClick={() => triggerSlide(-1)}
                aria-label="Previous featured product"
                className="group w-7 h-7 rounded-full hover:bg-white/70 flex items-center justify-center transition-[background-color,transform,opacity] duration-[600ms] ease-[var(--ease-luxury-hover)] active:scale-[0.95] disabled:opacity-45 cursor-pointer"
              >
                <ArrowLeft
                  className="w-3.5 h-3.5 transition-transform duration-[600ms] ease-[var(--ease-luxury-hover)] group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
              <span className="px-2 font-mono-tech text-[11px] font-semibold tabular-nums">
                0{activeIndex + 1} / 0{total}
              </span>
              <button
                type="button"
                disabled={isTransitioning}
                onClick={() => triggerSlide(1)}
                aria-label="Next featured product"
                className="group w-7 h-7 rounded-full hover:bg-white/70 flex items-center justify-center transition-[background-color,transform,opacity] duration-[600ms] ease-[var(--ease-luxury-hover)] active:scale-[0.95] disabled:opacity-45 cursor-pointer"
              >
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-[600ms] ease-[var(--ease-luxury-hover)] group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
