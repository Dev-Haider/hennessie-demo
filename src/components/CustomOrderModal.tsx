import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail, X } from 'lucide-react';

interface CustomOrderModalProps {
  isOpen: boolean;
  initialItemType?: string;
  onClose: () => void;
}

const ITEM_TYPES = [
  'Custom Pet Photo Doormat',
  'Custom Painted Banner',
  'Painted Teacher Door Sign',
  'Teacher Gift Eraser Kit',
  'Custom Handmade Wreath',
  'Custom Gift Bundle',
];

export function CustomOrderModal({
  isOpen,
  initialItemType,
  onClose,
}: CustomOrderModalProps) {
  const [itemType, setItemType] = useState(ITEM_TYPES[0]);
  const [notes, setNotes] = useState('');
  const [email, setEmail] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<'pickup' | 'shipping'>('pickup');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialItemType) {
      setItemType(initialItemType);
    }
  }, [initialItemType]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setNotes('');
    setEmail('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="custom-order-title"
    >
      <div
        className="fixed inset-0 bg-[#0C0D0C]/70 backdrop-blur-xs animate-backdrop-fade"
        onClick={handleClose}
      />

      <div className="relative z-10 w-full max-w-lg rounded-2xl bg-[#FFFFFF] border border-[#111211]/10 shadow-2xl overflow-hidden animate-modal-spring">
        <div className="px-6 py-5 bg-[#111211] text-[#F8F8F6] flex items-center justify-between">
          <div>
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#C8A96A]">
              Studio Commission
            </p>
            <h2
              id="custom-order-title"
              className="font-display text-xl sm:text-2xl font-bold tracking-tight mt-0.5"
            >
              Start a Custom Order
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close custom order modal"
            className="w-9 h-9 rounded-full bg-white/[0.08] hover:bg-white/[0.16] flex items-center justify-center text-white/80 hover:text-white transition-[background-color,color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] active:scale-[0.95] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="py-4 text-center">
              <div className="w-12 h-12 rounded-full bg-[#1C3528]/10 text-[#1C3528] flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#111211]">
                Commission Received
              </h3>
              <p className="mt-2.5 text-sm text-[#111211]/70 leading-relaxed">
                We logged your request for{' '}
                <span className="font-semibold text-[#111211]">{itemType}</span>{' '}
                ({deliveryMethod === 'pickup' ? 'Columbia, MD Pickup' : 'US Shipping'}).
              </p>

              <div className="mt-5 rounded-xl bg-[#F8F8F6] border border-[#111211]/8 p-4 text-left text-sm text-[#111211]/80 space-y-2">
                <div className="flex items-center gap-2 font-semibold text-[#1C3528]">
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Send Reference Photos</span>
                </div>
                <p className="text-xs leading-relaxed text-[#111211]/70">
                  Email pet photos or inspiration from{' '}
                  <span className="font-semibold text-[#111211]">{email}</span> to{' '}
                  <a
                    href="mailto:henncrafts@gmail.com"
                    className="font-semibold text-[#111211] underline underline-offset-2"
                  >
                    henncrafts@gmail.com
                  </a>
                  . Your pre-paint digital proof arrives within 48 hours.
                </p>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="mt-6 w-full py-3 rounded-full bg-[#111211] hover:bg-[#1C3528] text-[#F8F8F6] text-xs font-semibold uppercase tracking-[0.16em] transition-[background-color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="custom-item-type"
                  className="block font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#111211]/65 mb-1.5"
                >
                  Commission Object
                </label>
                <select
                  id="custom-item-type"
                  value={itemType}
                  onChange={(e) => setItemType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F8F6] border border-[#111211]/15 text-sm text-[#111211] focus:outline-2 focus:outline-[#111211]"
                >
                  {ITEM_TYPES.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#111211]/65 mb-1.5">
                  Delivery Preference
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('pickup')}
                    className={`py-2.5 px-3 rounded-full text-xs font-semibold border transition-[background-color,color,border-color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] active:scale-[0.97] cursor-pointer ${
                      deliveryMethod === 'pickup'
                        ? 'bg-[#111211] text-[#F8F8F6] border-[#111211]'
                        : 'bg-[#F8F8F6] text-[#111211] border-[#111211]/15 hover:border-[#111211]/35'
                    }`}
                  >
                    Columbia Pickup (24 Hrs)
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('shipping')}
                    className={`py-2.5 px-3 rounded-full text-xs font-semibold border transition-[background-color,color,border-color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] active:scale-[0.97] cursor-pointer ${
                      deliveryMethod === 'shipping'
                        ? 'bg-[#111211] text-[#F8F8F6] border-[#111211]'
                        : 'bg-[#F8F8F6] text-[#111211] border-[#111211]/15 hover:border-[#111211]/35'
                    }`}
                  >
                    Tracked Shipping
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="custom-email"
                  className="block font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#111211]/65 mb-1.5"
                >
                  Your Email
                </label>
                <input
                  id="custom-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F8F6] border border-[#111211]/15 text-sm text-[#111211] placeholder:text-[#111211]/40 focus:outline-2 focus:outline-[#111211]"
                />
              </div>

              <div>
                <label
                  htmlFor="custom-notes"
                  className="block font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#111211]/65 mb-1.5"
                >
                  Custom Details &amp; Timing
                </label>
                <textarea
                  id="custom-notes"
                  required
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share pet name, wording, color palette, or target event date..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F8F6] border border-[#111211]/15 text-sm text-[#111211] placeholder:text-[#111211]/40 focus:outline-2 focus:outline-[#111211]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-4 py-2.5 rounded-full text-xs font-medium text-[#111211]/70 hover:text-[#111211] hover:bg-[#F2F1EE] transition-[background-color,color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] active:scale-[0.97] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#111211] hover:bg-[#1C3528] text-[#F8F8F6] text-xs font-semibold uppercase tracking-[0.14em] transition-[background-color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer"
                >
                  Submit Request
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
