import React, { useState } from 'react';
import { Check, Instagram, Mail, MapPin } from 'lucide-react';
import { FALLBACK_LOGO_URL, OFFICIAL_LOGO_URL } from '../data/storeData';

interface FooterProps {
  onOpenCustomOrder: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export function Footer({ onOpenCustomOrder, onNavigateSection }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [logoSrc, setLogoSrc] = useState(OFFICIAL_LOGO_URL);

  const handleSubscribe = (event: React.FormEvent) => {
    event.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <footer className="bg-[#0C0D0C] text-[#F8F8F6] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 md:px-10 pt-16 md:pt-24 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Left: Brand & Newsletter */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <img
                src={logoSrc}
                alt="Hennessie Handcrafted logo"
                referrerPolicy="no-referrer"
                onError={() => {
                  if (logoSrc !== FALLBACK_LOGO_URL) {
                    setLogoSrc(FALLBACK_LOGO_URL);
                  }
                }}
                className="h-10 w-10 rounded-full bg-white p-0.5 object-contain shrink-0"
              />
              <span className="font-display text-lg font-bold tracking-[0.14em] uppercase text-[#F8F8F6]">
                HENNESSIE HANDCRAFTED
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/60 max-w-md">
              Modern handmade objects, custom pet portrait doormats, botanical wreaths, and small-batch soy candles crafted in Columbia, Maryland.
            </p>

            <div className="mt-8">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#C8A96A] mb-3">
                Studio Drops &amp; Local Pop-Ups
              </p>
              {subscribed ? (
                <div className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-white/[0.06] border border-white/15 text-xs text-[#F8F8F6]">
                  <Check className="w-4 h-4 text-[#C8A96A]" aria-hidden="true" />
                  <span>Subscribed. Welcome to the studio list.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex flex-col sm:flex-row gap-2.5 max-w-md"
                >
                  <label htmlFor="footer-newsletter" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-newsletter"
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Email address"
                    className="flex-1 px-4 py-3 rounded-full bg-white/[0.05] border border-white/15 text-sm text-[#F8F8F6] placeholder:text-white/40 focus:outline-2 focus:outline-[#C8A96A]"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-full bg-[#F8F8F6] hover:bg-[#C8A96A] text-[#111211] text-xs font-semibold uppercase tracking-[0.14em] transition-[background-color,color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] hover:-translate-y-0.5 active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right: 3 Columns */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#C8A96A] mb-4">
                Navigation
              </h3>
              <ul className="space-y-3 text-sm text-white/70">
                <li>
                  <a
                    href="#shop"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection('shop');
                    }}
                    className="hover:text-white transition-colors duration-[600ms] ease-[var(--ease-luxury-hover)]"
                  >
                    Shop All 36
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenCustomOrder}
                    className="hover:text-white transition-colors duration-[600ms] ease-[var(--ease-luxury-hover)] cursor-pointer"
                  >
                    Custom Commissions
                  </button>
                </li>
                <li>
                  <a
                    href="#about"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection('about');
                    }}
                    className="hover:text-white transition-colors duration-[600ms] ease-[var(--ease-luxury-hover)]"
                  >
                    Studio Story
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection('faq');
                    }}
                    className="hover:text-white transition-colors duration-[600ms] ease-[var(--ease-luxury-hover)]"
                  >
                    Care &amp; FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#C8A96A] mb-4">
                Columbia Studio
              </h3>
              <ul className="space-y-3 text-sm text-white/70">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#C8A96A] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    Columbia, MD 21045
                    <br />
                    <span className="text-xs text-white/45">
                      24-Hr Local Pickup
                    </span>
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#C8A96A] shrink-0" aria-hidden="true" />
                  <a
                    href="mailto:henncrafts@gmail.com"
                    className="hover:text-white underline underline-offset-4 transition-colors duration-[600ms] ease-[var(--ease-luxury-hover)]"
                  >
                    henncrafts@gmail.com
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#C8A96A] mb-4">
                Social
              </h3>
              <ul className="space-y-3 text-sm text-white/70">
                <li>
                  <a
                    href="https://www.instagram.com/HennessieHandcrafted"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors duration-[600ms] ease-[var(--ease-luxury-hover)]"
                  >
                    <Instagram className="w-4 h-4 text-[#C8A96A]" aria-hidden="true" />
                    <span>Instagram</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.facebook.com/HennessieHandcrafted"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors duration-[600ms] ease-[var(--ease-luxury-hover)]"
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.pinterest.com/HennessieHandcrafted"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors duration-[600ms] ease-[var(--ease-luxury-hover)]"
                  >
                    Pinterest
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Oversized Architectural Footer Wordmark */}
        <div className="pt-10 pb-6 border-b border-white/10 overflow-hidden">
          <p className="font-display font-bold uppercase tracking-tight leading-none text-[clamp(2rem,7.2vw,6.75rem)] text-white/[0.14] select-none whitespace-nowrap">
            HENNESSIE HANDCRAFTED
          </p>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-white/45">
          <p>© {new Date().getFullYear()} Hennessie Handcrafted</p>
          <p>Columbia, MD 21045 · henncrafts@gmail.com</p>
        </div>
      </div>
    </footer>
  );
}
