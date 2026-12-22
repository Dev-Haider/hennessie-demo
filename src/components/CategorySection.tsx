import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES, type FilterCategory } from '../data/storeData';
import { Reveal } from './Reveal';

interface CategorySectionProps {
  onSelectCategory: (category: FilterCategory) => void;
}

const BENTO_LAYOUTS = [
  {
    gridSpan: 'md:col-span-7',
    minHeight: 'min-h-[280px] md:min-h-[340px]',
    imageUrl: '/src/assets/images/custom_pet_doormat_1797595661211.jpg',
  },
  {
    gridSpan: 'md:col-span-5',
    minHeight: 'min-h-[280px] md:min-h-[340px]',
    imageUrl: '/src/assets/images/wooden_hoop_wreath_1797595662871.jpg',
  },
  {
    gridSpan: 'md:col-span-5',
    minHeight: 'min-h-[260px] md:min-h-[300px]',
    imageUrl: '/src/assets/images/artisan_soy_candle_1797595662436.jpg',
  },
  {
    gridSpan: 'md:col-span-7',
    minHeight: 'min-h-[260px] md:min-h-[300px]',
    imageUrl: '/src/assets/images/crocheted_lanyard_craft_1797595662141.jpg',
  },
];

export function CategorySection({ onSelectCategory }: CategorySectionProps) {
  return (
    <section className="py-20 md:py-28 bg-[#F8F8F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#1C3528] mb-2.5">
                Curated Disciplines
              </p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#111211]">
                Explore by Craft
              </h2>
            </div>
            <p className="text-sm text-[#111211]/65 max-w-md">
              Select a discipline to filter our 36 small-batch objects and bespoke commissions below.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {CATEGORIES.map((category, idx) => {
            const layout = BENTO_LAYOUTS[idx] ?? BENTO_LAYOUTS[0];
            return (
              <Reveal
                key={category.id}
                delayMs={idx * 60}
                className={layout.gridSpan}
              >
                <button
                  type="button"
                  onClick={() => onSelectCategory(category.filterTarget)}
                  className={`group relative w-full h-full ${layout.minHeight} rounded-2xl overflow-hidden bg-[#111211] border-2 border-transparent hover:border-[#C8A96A]/75 text-left cursor-pointer will-change-transform transition-[transform,border-color,box-shadow] duration-[650ms] ease-[var(--ease-luxury-hover)] hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-16px_rgba(17,18,17,0.34)] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C3528]`}
                >
                  <img
                    src={layout.imageUrl}
                    alt={category.alt}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover will-change-transform transition-transform duration-[850ms] ease-[var(--ease-luxury-hover)] group-hover:scale-[1.04]"
                  />

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#111211]/90 via-[#111211]/35 to-transparent opacity-95 group-hover:opacity-85 transition-opacity duration-[650ms] ease-[var(--ease-luxury-hover)]"
                  />

                  <div className="relative h-full p-6 sm:p-8 flex flex-col justify-end">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#C8A96A]">
                          {category.itemCountLabel}
                        </span>
                        <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F8F8F6]">
                          {category.title}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-white/75 max-w-sm transition-colors duration-[650ms] ease-[var(--ease-luxury-hover)] group-hover:text-white/90">
                          {category.subtitle}
                        </p>
                      </div>

                      <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-[#F8F8F6] group-hover:bg-[#C8A96A] group-hover:text-[#111211] group-hover:border-[#C8A96A] transition-[background-color,color,border-color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] shrink-0 overflow-hidden">
                        <ArrowUpRight
                          className="w-4 h-4 opacity-85 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 transition-[transform,opacity] duration-[600ms] ease-[var(--ease-luxury-hover)]"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
