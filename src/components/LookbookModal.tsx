import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES, getNextSlideIndex, getPrevSlideIndex } from '../utils/storeLogic';

interface LookbookModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShopLook: () => void;
}

export const LookbookModal: React.FC<LookbookModalProps> = ({
  isOpen,
  onClose,
  onShopLook,
}) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => getNextSlideIndex(prev, HERO_SLIDES.length));
    }, 2500);
    return () => window.clearInterval(timer);
  }, [isOpen]);

  const current = HERO_SLIDES[index];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="PA'LA PACA Campaign Lookbook"
            className="relative z-10 w-full max-w-[820px] bg-[#111111] text-white rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lookbook"
              className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="md:col-span-7 relative aspect-[3/4] max-h-[520px] w-full overflow-hidden bg-neutral-900">
              <AnimatePresence mode="sync">
                <motion.img
                  key={current.id}
                  src={current.src}
                  alt={current.alt}
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1.05 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />
              </AnimatePresence>

              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between z-10">
                <button
                  type="button"
                  onClick={() => setIndex((i) => getPrevSlideIndex(i, HERO_SLIDES.length))}
                  aria-label="Previous campaign photo"
                  className="w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-bold tracking-widest bg-black/60 px-3 py-1 rounded-full tabular-nums">
                  {current.number} / 04
                </span>
                <button
                  type="button"
                  onClick={() => setIndex((i) => getNextSlideIndex(i, HERO_SLIDES.length))}
                  aria-label="Next campaign photo"
                  className="w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-neutral-400">
                  SEASONAL CAMPAIGN
                </span>
                <h2 className="mt-2 font-serif-editorial text-2xl sm:text-3xl font-bold leading-tight">
                  PA&apos;LA PACA Lookbook
                </h2>
                <p className="mt-3 text-xs font-semibold text-[#84CC16] uppercase tracking-wider">
                  Look {current.number} — {current.outfitTag}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                  {current.title}. Crafted from heavyweight combed cotton for effortless oversized drape and contemporary urban styling.
                </p>

                <div className="mt-6 grid grid-cols-4 gap-2">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setIndex(idx)}
                      aria-label={`Select look ${s.number}`}
                      className={`aspect-[3/4] rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                        idx === index ? 'border-white scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={s.src}
                        alt={s.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onShopLook();
                }}
                className="mt-6 w-full py-3.5 px-5 rounded-xl bg-white text-[#111111] text-sm font-bold hover:bg-neutral-200 transition-colors cursor-pointer"
              >
                Shop This Collection
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
