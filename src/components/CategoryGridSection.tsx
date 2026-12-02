import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { FEATURED_CATEGORIES, CategoryCardItem } from '../utils/storeLogic';

interface CategoryGridSectionProps {
  activeCategory: string;
  onSelectCategory: (category: string) => void;
}

export const CategoryGridSection: React.FC<CategoryGridSectionProps> = ({
  activeCategory,
  onSelectCategory,
}) => {
  const handleCardClick = (cat: CategoryCardItem) => {
    onSelectCategory(cat.filterTag);
    const el = document.getElementById('bestsellers-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="categories-section"
      aria-labelledby="categories-heading"
      className="max-w-[1220px] mx-auto px-4 sm:px-8 pt-12 sm:pt-14 pb-6"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-end justify-between gap-4 mb-6 sm:mb-7"
      >
        <div>
          <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#57534E] mb-1">
            SHOP BY CATEGORY
          </span>
          <h2
            id="categories-heading"
            className="font-serif-editorial text-[28px] sm:text-[34px] font-bold leading-[1.12] text-[#111111]"
          >
            Find Your
            <br />
            Perfect Style
          </h2>
        </div>

        <button
          type="button"
          onClick={() => {
            onSelectCategory('All');
            const el = document.getElementById('bestsellers-section');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          className="group inline-flex items-center gap-2 text-[13px] font-bold text-[#111111] hover:opacity-75 transition-opacity pb-1 cursor-pointer whitespace-nowrap"
        >
          <span>View All Categories</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </motion.div>

      {/* 4 Category Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
        {FEATURED_CATEGORIES.map((item, idx) => {
          const isSelected = activeCategory === item.filterTag;
          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => handleCardClick(item)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.48,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`group relative w-full aspect-[211/243] rounded-2xl overflow-hidden bg-[#D5CCC2] text-left shadow-[0_4px_18px_rgba(0,0,0,0.06)] hover:shadow-[0_18px_36px_rgba(0,0,0,0.16)] hover:-translate-y-1.5 active:scale-[0.99] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-black cursor-pointer ${
                isSelected ? 'ring-2 ring-[#111111] ring-offset-2' : ''
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover object-[50%_15%] transition-transform duration-500 ease-out group-hover:scale-105"
              />

              {/* Measured bottom gradient scrim for WCAG contrast */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/85 via-black/45 to-transparent"
              />

              {/* Bottom Left Caption: Text moves upward slightly & arrow slides forward on hover */}
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex flex-col justify-end transition-transform duration-300 ease-out group-hover:-translate-y-1">
                <h3 className="text-white text-[15px] sm:text-[17px] font-bold leading-snug tracking-tight">
                  {item.title}
                </h3>
                <div className="mt-1 inline-flex items-center gap-1.5 text-white/95 text-[12px] sm:text-[13px] font-semibold">
                  <span>{item.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1.5" />
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
};
