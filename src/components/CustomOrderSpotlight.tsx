import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';

interface CustomOrderSpotlightProps {
  onOpenCustomOrder: () => void;
}

const STEPS = [
  {
    number: '01',
    title: 'Share Your Vision',
    description:
      'Submit your commission notes or email 1–3 clear pet photos, banner text, or door sign details to henncrafts@gmail.com.',
  },
  {
    number: '02',
    title: 'Approve Digital Proof',
    description:
      'Within 48 hours, we send back a bespoke layout mock-up for review. Nothing is painted or sealed until you approve.',
  },
  {
    number: '03',
    title: 'Crafted & Delivered',
    description:
      'Hand-finished in our Columbia studio and wrapped for 24-hour local pickup or tracked nationwide delivery.',
  },
];

export function CustomOrderSpotlight({
  onOpenCustomOrder,
}: CustomOrderSpotlightProps) {
  return (
    <section
      id="custom-orders"
      className="scroll-mt-14 py-20 md:py-28 bg-[#111211] text-[#F8F8F6]"
    >
      <div id="how-it-works" className="scroll-mt-14 max-w-7xl mx-auto px-5 md:px-10">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <div className="max-w-2xl">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#C8A96A] mb-3">
                Bespoke Studio Commissions
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.04] text-[#F8F8F6] text-balance">
                Custom Pet Doormats{' '}
                <span className="font-serif-accent italic font-normal text-[#C8A96A]">
                  &amp; Painted Banners.
                </span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-white/65 max-w-md leading-relaxed">
              Every custom portrait doormat, milestone banner, and classroom sign follows our three-stage studio commission workflow.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((step, idx) => (
            <Reveal key={step.number} delayMs={idx * 60}>
              <div className="group h-full rounded-2xl bg-white/[0.04] hover:bg-white/[0.06] border border-white/10 hover:border-[#C8A96A]/60 p-7 sm:p-8 flex flex-col justify-between will-change-transform transition-[transform,background-color,border-color,box-shadow] duration-[650ms] ease-[var(--ease-luxury-hover)] hover:-translate-y-2 hover:shadow-[0_0_32px_rgba(200,169,106,0.16)]">
                <div>
                  <span className="font-mono-tech text-3xl sm:text-4xl font-semibold text-[#C8A96A] group-hover:text-[#E5C98D] tabular-nums inline-block origin-left transition-[color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] group-hover:scale-110 mb-6">
                    {step.number}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#F8F8F6] group-hover:text-white transition-colors duration-[600ms] ease-[var(--ease-luxury-hover)]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65 group-hover:text-white/80 transition-colors duration-[600ms] ease-[var(--ease-luxury-hover)]">
                    {step.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={120}>
          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <p className="text-sm text-white/65">
              Send reference photos anytime to{' '}
              <a
                href="mailto:henncrafts@gmail.com"
                className="font-mono-tech text-xs text-[#C8A96A] underline underline-offset-4 hover:text-white transition-colors duration-[600ms] ease-[var(--ease-luxury-hover)]"
              >
                henncrafts@gmail.com
              </a>
            </p>

            <button
              type="button"
              onClick={onOpenCustomOrder}
              className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#F8F8F6] hover:bg-[#C8A96A] text-[#111211] text-sm font-semibold transition-[background-color,color,transform,box-shadow] duration-[600ms] ease-[var(--ease-luxury-hover)] hover:-translate-y-0.5 active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Start a Custom Order</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-[600ms] ease-[var(--ease-luxury-hover)] group-hover:translate-x-1.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
