import React from 'react';
import { motion } from 'motion/react';
import { CIRCULAR_CATEGORIES, CircularCategory } from '../utils/storeLogic';

interface CircularCategoryBarProps {
  activeCategory: string;
  onSelectCategory: (category: string) => void;
}

export const CircularCategoryBar: React.FC<CircularCategoryBarProps> = ({
  activeCategory,
  onSelectCategory,
}) => {
  const handleSelect = (item: CircularCategory) => {
    const nextCat = activeCategory === item.filterTag ? 'All' : item.filterTag;
    onSelectCategory(nextCat);
    const target = document.getElementById('bestsellers-section');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      aria-label="Quick Category Navigation"
      className="relative z-20 max-w-[1220px] mx-auto px-4 sm:px-8 -mt-10 md:-mt-14"
    >
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="bg-white rounded-2xl shadow-[0_10px_35px_rgba(0,0,0,0.06)] border border-black/[0.04] px-4 sm:px-8 py-5 sm:py-6"
      >
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-y-5 gap-x-3 sm:gap-x-4 items-center justify-items-center">
          {CIRCULAR_CATEGORIES.map((item, index) => {
            const isSelected = activeCategory.toLowerCase() === item.filterTag.toLowerCase();
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item)}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                aria-pressed={isSelected}
                className="group flex flex-col items-center gap-2 focus-visible:outline-2 focus-visible:outline-black rounded-xl cursor-pointer"
              >
                <div
                  className={`relative w-[68px] h-[68px] sm:w-[78px] sm:h-[78px] lg:w-[86px] lg:h-[86px] rounded-full overflow-hidden transition-all duration-300 ${
                    item.isSale
                      ? 'bg-[#111111] flex items-center justify-center shadow-sm group-hover:scale-105 group-hover:shadow-md'
                      : 'bg-[#EFEAE4] group-hover:scale-105 group-hover:shadow-md'
                  } ${
                    isSelected
                      ? 'ring-2 ring-[#111111] ring-offset-2'
                      : ''
                  }`}
                >
                  {item.isSale ? (
                    <span className="text-white font-extrabold text-[14px] sm:text-[15px] tracking-wider uppercase">
                      SALE
                    </span>
                  ) : (
                    <img
                      src={item.image}
                      alt={item.label}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  )}
                </div>
                <span
                  className={`text-[12px] sm:text-[12.5px] font-bold tracking-tight transition-colors duration-200 whitespace-nowrap ${
                    isSelected ? 'text-black underline underline-offset-4' : 'text-[#1A1A1A] group-hover:text-black'
                  }`}
                >
                  {item.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};
