import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQS } from '../data/storeData';
import { Reveal } from './Reveal';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section id="faq" className="scroll-mt-14 py-20 md:py-28 bg-[#F8F8F6]">
      <div className="max-w-3xl mx-auto px-5 md:px-10">
        <Reveal>
          <div className="mb-12">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#1C3528] mb-2.5">
              Information
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111211]">
              Frequently Asked Questions
            </h2>
          </div>
        </Reveal>

        <div className="divide-y divide-[#111211]/12 border-y border-[#111211]/12">
          {FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                  className="group w-full py-6 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111211] rounded-md"
                >
                  <span className="font-display text-lg sm:text-xl font-semibold text-[#111211] group-hover:text-[#1C3528] transition-colors duration-[600ms] ease-[var(--ease-luxury-hover)]">
                    {item.question}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-[background-color,color] duration-[600ms] ease-[var(--ease-luxury-hover)] ${
                      isOpen
                        ? 'bg-[#111211] text-[#C8A96A]'
                        : 'bg-transparent text-[#111211]/65 group-hover:bg-[#111211]/5 group-hover:text-[#111211]'
                    }`}
                  >
                    <Plus
                      className={`w-4 h-4 transition-transform duration-[600ms] ease-[var(--ease-luxury-hover)] ${
                        isOpen ? 'rotate-45' : 'rotate-0'
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </button>
                <div
                  id={`faq-panel-${item.id}`}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-[480ms] ease-[var(--ease-in-out-silk)] ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pb-6 pr-10 text-sm sm:text-base leading-relaxed text-[#111211]/70">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
