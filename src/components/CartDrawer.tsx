import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Minus, Trash2, ShoppingBag, CheckCircle2, ArrowRight } from 'lucide-react';
import { CartItem, calculateCartTotals, formatINR } from '../utils/storeLogic';

interface CartDrawerProps {
  isOpen: boolean;
  cart: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, size: string, delta: number) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  cart,
  onClose,
  onUpdateQuantity,
  onClearCart,
}) => {
  const [checkoutDone, setCheckoutDone] = useState(false);
  const { totalItems, subtotal, freeShippingUnlocked } = calculateCartTotals(cart);

  const handleCheckout = () => {
    setCheckoutDone(true);
    window.setTimeout(() => {
      onClearCart();
      setCheckoutDone(false);
      onClose();
    }, 2200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
            className="fixed top-0 right-0 bottom-0 w-full max-w-[410px] bg-[#FAF8F5] z-50 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-black/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#111111]" />
                <h2 className="font-serif-editorial text-xl font-bold text-[#111111]">
                  Your Bag ({totalItems})
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close shopping bag"
                className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-black/5 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            <div className="px-6 py-3 bg-[#EFEAE2] border-b border-black/5 text-xs font-medium text-[#2B2927]">
              {freeShippingUnlocked ? (
                <p className="font-semibold text-[#111111]">
                  Free express shipping unlocked on your order.
                </p>
              ) : (
                <p>
                  Add{' '}
                  <span className="font-bold text-[#111111] tabular-nums">
                    {formatINR(Math.max(0, 999 - subtotal))}
                  </span>{' '}
                  more for free express shipping.
                </p>
              )}
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {checkoutDone ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <CheckCircle2 className="w-12 h-12 text-[#16A34A] mb-3" />
                  <h3 className="font-serif-editorial text-2xl font-bold text-[#111111]">
                    Order Confirmed
                  </h3>
                  <p className="text-sm text-neutral-600 mt-2 max-w-[260px]">
                    Thank you for shopping with PA&apos;LA PACA. Your streetwear pieces are being prepared.
                  </p>
                </div>
              ) : cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-10 h-10 text-neutral-300 mb-3" />
                  <p className="text-base font-bold text-[#111111]">Your bag is empty</p>
                  <p className="text-xs text-neutral-500 mt-1 max-w-[240px]">
                    Explore our oversized graphic tees and streetwear picks to add items to your bag.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-5 px-5 py-2.5 rounded-xl bg-[#111111] text-white text-xs font-semibold hover:bg-neutral-800 transition-colors cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={`${item.product.id}-${item.size}`}
                    className="flex gap-4 bg-white p-3.5 rounded-xl border border-black/6 shadow-2xs"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 rounded-lg object-cover bg-[#E5DFD7] shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-bold text-[#111111] leading-snug truncate">
                            {item.product.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(item.product.id, item.size, -item.quantity)
                            }
                            aria-label={`Remove ${item.product.name} from bag`}
                            className="text-neutral-400 hover:text-red-500 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-neutral-500 mt-0.5">
                          Size: <span className="font-semibold text-[#111111]">{item.size}</span>
                        </p>
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center border border-black/15 rounded-lg bg-[#FAF8F5]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.product.id, item.size, -1)}
                            aria-label={`Decrease quantity of ${item.product.name}`}
                            className="w-7 h-7 flex items-center justify-center hover:bg-black/5 cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-bold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.product.id, item.size, 1)}
                            aria-label={`Increase quantity of ${item.product.name}`}
                            className="w-7 h-7 flex items-center justify-center hover:bg-black/5 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <p className="text-sm font-extrabold text-[#111111] tabular-nums">
                          {formatINR(item.product.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && !checkoutDone && (
              <div className="px-6 py-5 bg-white border-t border-black/10 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-neutral-600">Subtotal</span>
                  <span className="text-lg font-extrabold text-[#111111] tabular-nums">
                    {formatINR(subtotal)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full py-3.5 px-5 rounded-xl bg-[#111111] text-white text-sm font-semibold flex items-center justify-center gap-2 hover:bg-neutral-800 active:scale-[0.99] transition-all cursor-pointer"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
