import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface PromoBannersSectionProps {
  onShopSale: () => void;
  onExploreNewArrivals: () => void;
}

export const PromoBannersSection: React.FC<PromoBannersSectionProps> = ({
  onShopSale,
  onExploreNewArrivals,
}) => {
  return (
    <section
      id="promo-section"
      aria-label="Promotional Offers"
      className="max-w-[1220px] mx-auto px-4 sm:px-8 py-5 sm:py-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {/* Left Banner: Spring Sale Up to 50% Off */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="group relative rounded-2xl overflow-hidden bg-[#E5DDD5] min-h-[215px] sm:min-h-[238px] flex items-center justify-between shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_14px_32px_rgba(0,0,0,0.1)] transition-shadow duration-300"
        >
          {/* Left Copy & Button */}
          <div className="relative z-10 p-6 sm:p-8 max-w-[60%] flex flex-col justify-between">
            <div>
              <span className="block text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#3F3B37] mb-2">
                LIMITED TIME OFFER
              </span>
              <h3 className="font-serif-editorial text-[26px] sm:text-[32px] font-bold leading-[1.12] text-[#111111]">
                Spring Sale
                <br />
                Up to 50% Off
              </h3>
            </div>

            <div className="mt-5">
              <button
                type="button"
                onClick={onShopSale}
                className="group/btn inline-flex items-center gap-2.5 bg-[#111111] text-white px-5 py-2.5 rounded-lg text-[12.5px] sm:text-[13px] font-semibold hover:bg-[#242424] active:scale-[0.98] transition-all duration-200 cursor-pointer whitespace-nowrap"
              >
                <span>Shop The Sale</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Right Model Image with subtle hover zoom */}
          <div className="absolute right-0 top-0 bottom-0 w-[52%] sm:w-[50%] overflow-hidden pointer-events-none">
            <img
              src="/src/assets/images/hero_01_sharp_1796236678580.jpg"
              alt="Spring Sale Model wearing PA'LA PACA oversized black T-shirt"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-cover object-[50%_12%] transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#E5DDD5] to-transparent"
            />
          </div>
        </motion.div>

        {/* Right Banner: Fresh Styles Just Landed */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="group relative rounded-2xl overflow-hidden bg-[#E5DDD5] min-h-[215px] sm:min-h-[238px] flex items-center justify-between shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_14px_32px_rgba(0,0,0,0.1)] transition-shadow duration-300"
        >
          {/* Left Copy & Button */}
          <div className="relative z-10 p-6 sm:p-8 max-w-[58%] flex flex-col justify-between">
            <div>
              <span className="block text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#3F3B37] mb-2">
                NEW ARRIVALS
              </span>
              <h3 className="font-serif-editorial text-[26px] sm:text-[32px] font-bold leading-[1.12] text-[#111111]">
                Fresh Styles
                <br />
                Just Landed
              </h3>
            </div>

            <div className="mt-5">
              <button
                type="button"
                onClick={onExploreNewArrivals}
                className="group/btn inline-flex items-center gap-2.5 bg-[#111111] text-white px-5 py-2.5 rounded-lg text-[12.5px] sm:text-[13px] font-semibold hover:bg-[#242424] active:scale-[0.98] transition-all duration-200 cursor-pointer whitespace-nowrap"
              >
                <span>Explore Now</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Right Hanging Tees Image with subtle hover zoom */}
          <div className="absolute right-0 top-0 bottom-0 w-[56%] sm:w-[55%] overflow-hidden pointer-events-none">
            <img
              src="/src/assets/images/promo_arrivals_rack_4k_1796237656335.jpg"
              alt="New Arrivals rack of oversized black and cream PA'LA PACA T-shirts"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-cover object-right transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#E5DDD5] to-transparent"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
