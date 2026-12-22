import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import type { Product } from '../data/storeData';

export interface CartItem {
  cartItemKey: string;
  product: Product;
  variantLabel?: string;
  unitPrice: number;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (cartItemKey: string, delta: number) => void;
  onRemoveItem: (cartItemKey: string) => void;
  onClearCart: () => void;
  onBrowseShop: () => void;
}

const FREE_SHIPPING_THRESHOLD = 75;

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onBrowseShop,
}: CartDrawerProps) {
  const [fulfillment, setFulfillment] = useState<'pickup' | 'shipping'>('pickup');
  const [customerEmail, setCustomerEmail] = useState('');
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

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

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const shippingCost =
    fulfillment === 'pickup' || subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : 8;
  const total = subtotal + shippingCost;

  const handlePlaceOrder = (event: React.FormEvent) => {
    event.preventDefault();
    const randomCode = `HH-${Math.floor(1040 + Math.random() * 890)}`;
    setOrderNumber(randomCode);
    setOrderSubmitted(true);
    onClearCart();
  };

  const handleResetAndClose = () => {
    setOrderSubmitted(false);
    setCustomerEmail('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      <div
        className="fixed inset-0 bg-[#0C0D0C]/65 backdrop-blur-xs animate-backdrop-fade"
        onClick={handleResetAndClose}
      />

      <div className="relative z-10 w-full max-w-md bg-[#FFFFFF] h-full shadow-2xl border-l border-[#111211]/10 flex flex-col animate-drawer-right">
        <div className="px-6 py-5 border-b border-[#111211]/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-[#111211]" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold tracking-tight text-[#111211]">
              Shopping Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close shopping bag"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#111211]/60 hover:text-[#111211] hover:bg-[#F2F1EE] transition-[background-color,color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] active:scale-[0.95] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Columbia MD Pickup / Free Shipping Progress Bar */}
        {items.length > 0 && !orderSubmitted && (
          <div className="px-6 py-3.5 bg-[#F8F8F6] border-b border-[#111211]/10">
            {fulfillment === 'pickup' ? (
              <div className="flex items-center gap-2 text-xs text-[#111211]">
                <MapPin className="w-4 h-4 text-[#1C3528] shrink-0" aria-hidden="true" />
                <span>
                  <strong className="font-semibold">Columbia, MD Local Pickup:</strong>{' '}
                  Free &amp; ready in 24 hours
                </span>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#111211] mb-1.5">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Truck className="w-3.5 h-3.5 text-[#1C3528]" aria-hidden="true" />
                    {remainingForFreeShipping === 0
                      ? 'Free US Shipping unlocked'
                      : `Add $${remainingForFreeShipping.toFixed(2)} for Free US Shipping`}
                  </span>
                  <span className="font-mono-tech text-[11px] font-semibold text-[#1C3528] tabular-nums">
                    {Math.round(shippingProgress)}%
                  </span>
                </div>
                <div className="w-full h-1 rounded-full bg-[#111211]/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#111211] transition-[width] duration-500 ease-[var(--ease-out-expo)]"
                    style={{ width: `${shippingProgress}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {orderSubmitted ? (
            <div className="py-10 text-center">
              <div className="w-12 h-12 rounded-full bg-[#1C3528]/10 text-[#1C3528] flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#111211]">
                Order {orderNumber} Reserved
              </h3>
              <p className="mt-3 text-sm text-[#111211]/70 leading-relaxed">
                Your order summary has been sent to{' '}
                <span className="font-semibold text-[#111211]">
                  {customerEmail || 'your inbox'}
                </span>
                .
              </p>
              <div className="mt-6 rounded-xl bg-[#F8F8F6] border border-[#111211]/8 p-4 text-left text-xs text-[#111211]/75 space-y-1.5">
                <p className="font-semibold text-[#111211]">
                  {fulfillment === 'pickup' ? 'Columbia, MD 24-Hr Pickup' : 'Tracked US Shipping'}
                </p>
                <p>
                  {fulfillment === 'pickup'
                    ? 'Ready for pickup near Columbia, MD 21045 within 24 hours.'
                    : 'Your pieces will be wrapped and dispatched within 2–3 business days.'}
                </p>
                <p>
                  Custom pet photo orders: email images to{' '}
                  <span className="font-semibold text-[#1C3528]">
                    henncrafts@gmail.com
                  </span>
                  .
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="mt-6 w-full py-3 rounded-full bg-[#111211] hover:bg-[#1C3528] text-[#F8F8F6] text-xs font-semibold uppercase tracking-[0.14em] transition-[background-color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-12 h-12 rounded-full bg-[#F2F1EE] flex items-center justify-center text-[#111211] mb-4">
                <ShoppingBag className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="font-display text-xl font-bold text-[#111211]">
                Your bag is empty
              </p>
              <p className="mt-2 text-sm text-[#111211]/60 max-w-xs">
                Explore all 36 handmade wreaths, soy candles, crochet accessories, and custom pet doormats.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseShop();
                }}
                className="mt-6 px-6 py-2.5 rounded-full bg-[#111211] hover:bg-[#1C3528] text-[#F8F8F6] text-xs font-semibold uppercase tracking-[0.14em] transition-[background-color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer"
              >
                Browse Collection
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#111211]/10">
              {items.map(({ cartItemKey, product, variantLabel, unitPrice, quantity }) => (
                <li key={cartItemKey} className="py-4 flex gap-4">
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-[#F5F3EE] p-1 shrink-0">
                    <img
                      src={product.mainImage}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain rounded-md"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-sm font-semibold text-[#111211] leading-tight truncate">
                        {product.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(cartItemKey)}
                        aria-label={`Remove ${product.name}`}
                        className="text-[#111211]/40 hover:text-[#111211] transition-colors duration-[600ms] ease-[var(--ease-luxury-hover)] cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs font-medium text-[#1C3528] mt-0.5 truncate">
                      {variantLabel ?? product.materialHighlight}
                    </p>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#111211]/15 rounded-full bg-[#F8F8F6]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(cartItemKey, -1)}
                          aria-label={`Decrease quantity of ${product.name}`}
                          className="w-7 h-7 flex items-center justify-center text-[#111211]/75 hover:text-[#111211] transition-[color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] active:scale-[0.9] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center font-mono-tech text-xs font-semibold tabular-nums text-[#111211]">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(cartItemKey, 1)}
                          aria-label={`Increase quantity of ${product.name}`}
                          className="w-7 h-7 flex items-center justify-center text-[#111211]/75 hover:text-[#111211] transition-[color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] active:scale-[0.9] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-mono-tech text-xs sm:text-sm font-semibold text-[#111211] tabular-nums">
                        ${(unitPrice * quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && !orderSubmitted && (
          <form
            onSubmit={handlePlaceOrder}
            className="border-t border-[#111211]/10 bg-[#F8F8F6] px-6 py-5 space-y-4"
          >
            <div>
              <span className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#111211]/60 mb-2">
                Fulfillment
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setFulfillment('pickup')}
                  className={`py-2 px-3 rounded-full text-xs font-semibold border transition-[background-color,color,border-color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] active:scale-[0.97] cursor-pointer ${
                    fulfillment === 'pickup'
                      ? 'bg-[#111211] text-[#F8F8F6] border-[#111211]'
                      : 'bg-[#FFFFFF] text-[#111211] border-[#111211]/15 hover:border-[#111211]/35'
                  }`}
                >
                  Columbia Pickup (Free)
                </button>
                <button
                  type="button"
                  onClick={() => setFulfillment('shipping')}
                  className={`py-2 px-3 rounded-full text-xs font-semibold border transition-[background-color,color,border-color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] active:scale-[0.97] cursor-pointer ${
                    fulfillment === 'shipping'
                      ? 'bg-[#111211] text-[#F8F8F6] border-[#111211]'
                      : 'bg-[#FFFFFF] text-[#111211] border-[#111211]/15 hover:border-[#111211]/35'
                  }`}
                >
                  US Shipping ($8)
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="cart-checkout-email"
                className="block font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#111211]/60 mb-1.5"
              >
                Confirmation Email
              </label>
              <input
                id="cart-checkout-email"
                type="email"
                required
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-2.5 rounded-full bg-[#FFFFFF] border border-[#111211]/15 text-sm text-[#111211] placeholder:text-[#111211]/40 focus:outline-2 focus:outline-[#111211]"
              />
            </div>

            <div className="space-y-1.5 text-sm pt-1">
              <div className="flex justify-between text-[#111211]/70">
                <span>Subtotal</span>
                <span className="font-mono-tech tabular-nums">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#111211]/70">
                <span>{fulfillment === 'pickup' ? 'Columbia Pickup' : 'Shipping'}</span>
                <span className="font-mono-tech tabular-nums">
                  {shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#111211] pt-2 border-t border-[#111211]/10">
                <span>Total</span>
                <span className="font-mono-tech tabular-nums">${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-[#111211] hover:bg-[#1C3528] text-[#F8F8F6] text-xs font-semibold uppercase tracking-[0.16em] transition-[background-color,transform] duration-[600ms] ease-[var(--ease-luxury-hover)] hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer"
            >
              Reserve Order • ${total.toFixed(2)}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
