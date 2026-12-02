import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Star, Heart, ShoppingBag, Check } from 'lucide-react';
import { ProductItem, formatINR } from '../utils/storeLogic';

interface ProductQuickViewModalProps {
  product: ProductItem | null;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: ProductItem, size: string) => void;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({
  product,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
}) => {
  const [selectedSize, setSelectedSize] = useState('L');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize('L');
      setAdded(false);
    }
  }, [product]);

  const handleAdd = () => {
    if (!product) return;
    onAddToCart(product, selectedSize);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/55 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label={product.name}
            className="relative z-10 w-full max-w-[760px] bg-[#FAF8F5] rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-white/90 shadow-sm flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4 text-[#111111]" />
            </button>

            <div className="bg-[#E5DFD7] aspect-[4/3] md:aspect-auto md:h-full overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#57534E]">
                  {product.category} · PA&apos;LA PACA
                </span>
                <h2 className="mt-1.5 font-serif-editorial text-2xl font-bold text-[#111111]">
                  {product.name}
                </h2>

                <div className="mt-2.5 flex items-center gap-3">
                  <span className="text-xl font-extrabold text-[#111111] tabular-nums">
                    {formatINR(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-neutral-400 line-through tabular-nums">
                      {formatINR(product.originalPrice)}
                    </span>
                  )}
                </div>

                <div className="mt-2 flex items-center gap-1.5">
                  <div className="flex items-center text-[#F59E0B]">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-3.5 h-3.5 fill-[#F59E0B]" />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-neutral-600 tabular-nums">
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>

                <p className="mt-4 text-[13.5px] leading-relaxed text-[#44403C]">
                  {product.description}
                </p>

                {/* Size Selector */}
                <div className="mt-5">
                  <span className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-2">
                    Select Size
                  </span>
                  <div className="flex items-center gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`w-10 h-10 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          selectedSize === size
                            ? 'bg-[#111111] text-white shadow-sm'
                            : 'bg-white border border-black/12 text-[#111111] hover:border-black/40'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-black/10 flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleAdd}
                  className={`flex-1 py-3 px-5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    added
                      ? 'bg-[#16A34A] text-white'
                      : 'bg-[#111111] text-white hover:bg-neutral-800'
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Bag</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label="Toggle wishlist"
                  className="w-11 h-11 rounded-xl bg-white border border-black/12 flex items-center justify-center hover:border-black/35 transition-colors cursor-pointer"
                >
                  <Heart
                    className={`w-4.5 h-4.5 ${
                      isWishlisted ? 'fill-red-500 text-red-500' : 'text-[#111111]'
                    }`}
                  />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
