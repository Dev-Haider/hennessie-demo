import React from 'react';
import { Star } from 'lucide-react';
import { REVIEWS } from '../data/storeData';
import { Reveal } from './Reveal';

export function StoryAndReviews() {
  return (
    <section
      id="about"
      className="scroll-mt-14 py-20 md:py-28 bg-[#F8F8F6] border-b border-[#111211]/8"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <div className="group aspect-[4/3] rounded-2xl overflow-hidden bg-[#E9E8E3]">
                <img
                  src="/src/assets/images/hero_botanical_atelier_1797595660891.jpg"
                  alt="Hennessie Handcrafted Columbia studio tabletop with botanical wreath and small-batch candle"
                  loading="lazy"
                  className="w-full h-full object-cover will-change-transform transition-transform duration-[850ms] ease-[var(--ease-luxury-hover)] group-hover:scale-[1.03]"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#1C3528] mb-3">
                The Studio
              </p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#111211] leading-[1.06] text-balance">
                Crafted in Columbia, Maryland{' '}
                <span className="font-serif-accent italic font-normal text-[#1C3528]">
                  for Lived-In Homes.
                </span>
              </h2>
              <p className="mt-5 text-base text-[#111211]/70 leading-relaxed max-w-2xl">
                Hennessie Handcrafted pairs tactile fiber arts, Assateague Island coastal shells, hand-poured soy wax, and custom pet portraiture into functional objects built to outlast trends.
              </p>
              <p className="mt-3 text-base text-[#111211]/70 leading-relaxed max-w-2xl">
                Every doormat is illustrated by hand from your photographs, every wreath is assembled stem by stem, and local Columbia pickup orders are packed ready within 24 hours.
              </p>

              <div className="mt-7 pt-6 border-t border-[#111211]/10 flex flex-wrap gap-x-6 gap-y-2 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#111211]/65">
                <span>Small-Batch Studio</span>
                <span aria-hidden="true" className="text-[#C8A96A]">•</span>
                <span>24-Hr Columbia Pickup</span>
                <span aria-hidden="true" className="text-[#C8A96A]">•</span>
                <span>Pre-Paint Digital Proofs</span>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-20 pt-14 border-t border-[#111211]/10">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#1C3528] mb-2">
                  Verified Collectors
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111211]">
                  Notes from Columbia &amp; Beyond
                </h3>
              </div>
              <span className="font-mono-tech text-xs text-[#111211]/55">
                5.0 / 5.0 Average Rating
              </span>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((review, idx) => (
              <Reveal key={review.id} delayMs={idx * 60}>
                <article className="h-full rounded-2xl bg-[#FFFFFF] border border-[#111211]/8 hover:border-[#111211]/18 p-7 flex flex-col justify-between will-change-transform transition-[transform,border-color,box-shadow] duration-[650ms] ease-[var(--ease-luxury-hover)] hover:-translate-y-1 hover:shadow-[0_18px_36px_-14px_rgba(17,18,17,0.1)]">
                  <div>
                    <div
                      className="flex items-center gap-1 text-[#C8A96A] mb-4"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="w-3.5 h-3.5 fill-[#C8A96A] text-[#C8A96A]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed text-[#111211]/80">
                      “{review.quote}”
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#111211]/8">
                    <p className="font-display text-sm font-bold text-[#111211]">
                      {review.author}
                    </p>
                    <p className="font-mono-tech text-[11px] text-[#111211]/50 mt-0.5">
                      {review.location} · {review.purchasedItem}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
