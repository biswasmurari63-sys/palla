import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Heart, Star, ShoppingBag, Check } from 'lucide-react';
import { ProductItem, formatINR } from '../utils/storeLogic';

interface BestSellersSectionProps {
  products: ProductItem[];
  activeCategory: string;
  searchQuery: string;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: ProductItem, size?: string) => void;
  onResetFilters: () => void;
  onSelectProduct: (product: ProductItem) => void;
}

export const BestSellersSection: React.FC<BestSellersSectionProps> = ({
  products,
  activeCategory,
  searchQuery,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onResetFilters,
  onSelectProduct,
}) => {
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const handleQuickAdd = (e: React.MouseEvent, product: ProductItem) => {
    e.stopPropagation();
    onAddToCart(product, 'L');
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === product.id ? null : prev));
    }, 1200);
  };

  const isFiltered = activeCategory !== 'All' || searchQuery.trim() !== '';

  return (
    <section
      id="bestsellers-section"
      aria-labelledby="bestsellers-heading"
      className="max-w-[1220px] mx-auto px-4 sm:px-8 pt-6 pb-16 sm:pb-20"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-wrap items-end justify-between gap-4 mb-6 sm:mb-7"
      >
        <div>
          <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#57534E] mb-1">
            BEST SELLERS
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <h2
              id="bestsellers-heading"
              className="font-serif-editorial text-[28px] sm:text-[34px] font-bold leading-[1.12] text-[#111111]"
            >
              Our Most Loved Picks
            </h2>
            {isFiltered && (
              <span className="text-xs font-medium text-neutral-500">
                · Showing {products.length} {products.length === 1 ? 'item' : 'items'}
                {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
                {searchQuery.trim() ? ` matching "${searchQuery}"` : ''}
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onResetFilters}
          className="group inline-flex items-center gap-2 text-[13px] font-bold text-[#111111] hover:opacity-75 transition-opacity pb-1 cursor-pointer whitespace-nowrap"
        >
          <span>{isFiltered ? 'Show All Products' : 'View All Products'}</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </motion.div>

      {/* Empty Search State */}
      {products.length === 0 ? (
        <div className="bg-white rounded-2xl border border-black/8 p-10 text-center">
          <p className="text-base font-bold text-[#111111]">
            No graphic tees matched your current filter.
          </p>
          <p className="text-xs text-neutral-500 mt-1">
            Try clearing your search query or explore the full PA&apos;LA PACA collection.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-4 inline-flex items-center gap-2 bg-[#111111] text-white px-5 py-2.5 rounded-xl text-xs font-semibold hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        /* 5-Column Product Grid with Staggered Reveal */
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {products.map((product, index) => {
            const isWishlisted = wishlistIds.includes(product.id);
            const isAdded = recentlyAddedId === product.id;

            return (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col rounded-2xl transition-all duration-300 hover:-translate-y-1.5"
              >
                {/* Product Image Container — Preserves Exact Proportions & Prints */}
                <div
                  onClick={() => onSelectProduct(product)}
                  className="relative w-full aspect-[163/140] rounded-xl overflow-hidden bg-[#E5DFD7] shadow-[0_3px_14px_rgba(0,0,0,0.04)] group-hover:shadow-[0_14px_28px_rgba(0,0,0,0.12)] transition-shadow duration-300 cursor-pointer"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />

                  {/* Top-Right Favorite / Heart Button */}
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.82 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(product.id);
                    }}
                    aria-label={
                      isWishlisted
                        ? `Remove ${product.name} from favorites`
                        : `Save ${product.name} to favorites`
                    }
                    aria-pressed={isWishlisted}
                    className="absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-white/95 shadow-sm flex items-center justify-center text-[#111111] hover:scale-110 transition-transform duration-200 cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 transition-colors duration-200 ${
                        isWishlisted ? 'fill-red-500 text-red-500' : 'text-[#111111]'
                      }`}
                      strokeWidth={2}
                    />
                  </motion.button>

                  {/* Desktop Hover-Only Add-to-Cart Quick Action Bar */}
                  <div className="hidden md:block absolute inset-x-2.5 bottom-2.5 z-10 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 focus-within:opacity-100 focus-within:translate-y-0 transition-all duration-200">
                    <button
                      type="button"
                      onClick={(e) => handleQuickAdd(e, product)}
                      aria-label={`Add ${product.name} to cart`}
                      className={`w-full py-2 px-3 rounded-lg text-[11.5px] font-bold tracking-wide flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-all duration-200 cursor-pointer whitespace-nowrap ${
                        isAdded
                          ? 'bg-[#16A34A] text-white'
                          : 'bg-[#111111]/95 text-white hover:bg-black'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Added to Bag</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Add to Cart</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Product Details — Exact Name, ₹ Price, Gold Stars, Review Count */}
                <div className="pt-3 px-0.5 flex-1 flex flex-col justify-between">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="text-left group-hover:text-black transition-colors cursor-pointer"
                  >
                    <h3 className="text-[13.5px] sm:text-[14px] font-bold leading-[1.28] text-[#111111] line-clamp-2">
                      {product.name}
                    </h3>
                  </button>

                  <div className="mt-1.5">
                    <p className="text-[14px] font-extrabold text-[#111111] tabular-nums">
                      {formatINR(product.price)}
                    </p>

                    {/* 5 Star Rating + Count */}
                    <div
                      className="mt-1 flex items-center gap-1"
                      aria-label={`Rated ${product.rating} out of 5 stars from ${product.reviews} reviews`}
                    >
                      <div className="flex items-center text-[#F59E0B]">
                        {[1, 2, 3, 4].map((star) => (
                          <Star
                            key={star}
                            className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]"
                          />
                        ))}
                        <Star className="w-3.5 h-3.5 fill-[#F59E0B]/45 text-[#F59E0B]" />
                      </div>
                      <span className="text-[11.5px] font-medium text-[#57534E] tabular-nums ml-0.5">
                        ({product.reviews})
                      </span>
                    </div>

                    {/* Clean Mobile Quick-Add Bar Below Card Info (keeps T-shirt artwork unobscured) */}
                    <button
                      type="button"
                      onClick={(e) => handleQuickAdd(e, product)}
                      aria-label={`Quick add ${product.name} to cart`}
                      className={`mt-2.5 w-full md:hidden py-2 px-3 rounded-lg text-[11.5px] font-bold tracking-wide flex items-center justify-center gap-1.5 active:scale-95 transition-all duration-200 cursor-pointer whitespace-nowrap ${
                        isAdded
                          ? 'bg-[#16A34A] text-white'
                          : 'bg-[#111111] text-white hover:bg-neutral-800'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Added to Bag</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Add to Cart</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </section>
  );
};
