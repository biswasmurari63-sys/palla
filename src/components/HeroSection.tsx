import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Play, Truck, RotateCcw, ShieldCheck } from 'lucide-react';
import {
  HERO_SLIDES,
  HERO_AUTOPLAY_INTERVAL_MS,
  getNextSlideIndex,
} from '../utils/storeLogic';

interface HeroSectionProps {
  onShopNow: () => void;
  onExploreCollection: () => void;
  onWatchLookbook: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onShopNow,
  onExploreCollection,
  onWatchLookbook,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  // Preload all 4 hero campaign images on mount so transitions never flicker
  useEffect(() => {
    HERO_SLIDES.forEach((slide) => {
      const img = new Image();
      img.src = slide.src;
    });
  }, []);

  // Preload next slide explicitly
  useEffect(() => {
    const nextIdx = getNextSlideIndex(activeIndex, HERO_SLIDES.length);
    const img = new Image();
    img.src = HERO_SLIDES[nextIdx].src;
  }, [activeIndex]);

  // Continuous 2-second automatic slideshow rotation
  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => getNextSlideIndex(prev, HERO_SLIDES.length));
    }, HERO_AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({
      x: normX * 8,
      y: normY * 6,
    });
  };

  const handleMouseLeave = () => {
    setMouseOffset({ x: 0, y: 0 });
  };

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="top"
      aria-label="Featured Fashion Campaign"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full overflow-hidden bg-[#DDD4CA]"
    >
      {/* ==================== DESKTOP HERO (Split Layout) ==================== */}
      <div className="hidden md:block relative min-h-[670px] lg:min-h-[710px] w-full overflow-hidden bg-gradient-to-r from-[#EAE3DC] via-[#DFD6CC] to-[#C8BEB3]">
        {/* Architectural warm plaster & diagonal sunlight texture matching reference */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(118deg, rgba(250,245,240,0.88) 0%, rgba(235,226,216,0.75) 33%, rgba(196,184,171,0.52) 48%, rgba(212,202,191,0.2) 68%, rgba(186,176,166,0.35) 100%)',
          }}
        />

        {/* Right Side: 4-Image Automatic Cinematic Slideshow */}
        <div
          data-testid="desktop-hero-slideshow"
          data-active-slide={activeSlide.number}
          className="
            absolute top-0 right-0 bottom-0
            w-[58%] lg:w-[56%]
            overflow-hidden select-none
          "
        >
          <AnimatePresence mode="sync">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, scale: 1.01 }}
              animate={{
                opacity: 1,
                scale: 1.045,
                x: mouseOffset.x,
                y: mouseOffset.y,
              }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 0.75, ease: 'easeInOut' },
                scale: { duration: 2.2, ease: 'easeOut' },
                x: { duration: 0.4, ease: 'easeOut' },
                y: { duration: 0.4, ease: 'easeOut' },
              }}
              className="absolute inset-0 w-full h-full"
            >
              <img
                src={activeSlide.src}
                alt={activeSlide.alt}
                referrerPolicy="no-referrer"
                fetchPriority={activeIndex === 0 ? 'high' : 'auto'}
                className="w-full h-full object-cover object-[50%_18%]"
              />
            </motion.div>
          </AnimatePresence>

          {/* Soft architectural gradient blend on left edge so split layout flows seamlessly */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-36 lg:w-48 bg-gradient-to-r from-[#E4DBD1] via-[#E4DBD1]/70 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#DFD6CC]/45 to-transparent"
          />
        </div>

        {/* Content Container: Stable Left Column + Right Vertical Slide Numbers */}
        <div className="relative z-10 max-w-[1280px] mx-auto px-8 pt-28 pb-24 min-h-[670px] lg:min-h-[710px] flex items-center justify-between">
          {/* Left Text & CTA Area */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[540px] flex flex-col justify-between space-y-8"
          >
            <div>
              <span className="inline-block text-[12px] font-bold uppercase tracking-[0.22em] text-[#181818] mb-3">
                NEW COLLECTION
              </span>

              <h1 className="font-serif-editorial text-[54px] lg:text-[68px] font-semibold leading-[1.06] tracking-[-0.02em] text-[#111111]">
                Elevate Your
                <br />
                Everyday Style
              </h1>

              <p className="mt-5 text-[15px] lg:text-[16px] leading-[1.6] text-[#2B2927] font-medium max-w-[420px]">
                Discover timeless pieces crafted for comfort,
                <br className="hidden sm:inline" /> designed for elegance, made for you.
              </p>

              {/* CTA Buttons */}
              <div className="mt-7 flex items-center gap-5">
                <button
                  type="button"
                  onClick={onShopNow}
                  className="group inline-flex items-center gap-3 bg-[#111111] text-white px-7 py-3.5 rounded-xl text-[14px] font-semibold tracking-wide shadow-[0_8px_20px_rgba(0,0,0,0.16)] hover:bg-[#222222] hover:shadow-[0_12px_26px_rgba(0,0,0,0.22)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 cursor-pointer whitespace-nowrap"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>

                <button
                  type="button"
                  onClick={onWatchLookbook}
                  className="group inline-flex items-center gap-3 py-2 px-2 rounded-xl text-[14px] font-bold text-[#111111] hover:opacity-85 active:scale-[0.98] transition-all duration-200 cursor-pointer whitespace-nowrap"
                >
                  <span className="w-11 h-11 rounded-full bg-white/85 border border-black/10 shadow-xs flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                    <Play className="w-4 h-4 fill-[#111111] text-[#111111] ml-0.5" />
                  </span>
                  <span>Watch Lookbook</span>
                </button>
              </div>
            </div>

            {/* Bottom Trust Features Strip */}
            <div className="pt-6 grid grid-cols-3 gap-5 max-w-[510px]">
              <div className="flex items-center gap-2.5">
                <Truck className="w-6 h-6 text-[#111111] shrink-0" strokeWidth={1.7} />
                <div>
                  <p className="text-[12.5px] font-bold text-[#111111] leading-tight whitespace-nowrap">
                    Free Shipping
                  </p>
                  <p className="text-[11px] text-[#4A4642] leading-tight mt-0.5 whitespace-nowrap">
                    On orders over $99
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <RotateCcw className="w-6 h-6 text-[#111111] shrink-0" strokeWidth={1.7} />
                <div>
                  <p className="text-[12.5px] font-bold text-[#111111] leading-tight whitespace-nowrap">
                    Easy Returns
                  </p>
                  <p className="text-[11px] text-[#4A4642] leading-tight mt-0.5 whitespace-nowrap">
                    30-day returns
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-6 h-6 text-[#111111] shrink-0" strokeWidth={1.7} />
                <div>
                  <p className="text-[12.5px] font-bold text-[#111111] leading-tight whitespace-nowrap">
                    Secure Payment
                  </p>
                  <p className="text-[11px] text-[#4A4642] leading-tight mt-0.5 whitespace-nowrap">
                    100% protected
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Vertical Slide Indicator matching reference (01 | 02 03 04) */}
          <div
            aria-label="Hero Slide Controls"
            className="flex flex-col items-center gap-2.5 z-20 select-none bg-white/30 backdrop-blur-xs px-2.5 py-3.5 rounded-full border border-black/5"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <React.Fragment key={slide.id}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View campaign slide ${slide.number}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`text-[12px] tabular-nums transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'font-extrabold text-[#111111] scale-110'
                        : 'font-medium text-[#111111]/60 hover:text-[#111111]'
                    }`}
                  >
                    {slide.number}
                  </button>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="w-[1.5px] h-6 bg-[#111111] rounded-full transition-all duration-300"
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>

      {/* ==================== MOBILE HERO (Mobile-First Stacked Layout) ==================== */}
      <div className="block md:hidden pt-16 bg-[#FAF8F5]">
        {/* Prominent Top Fashion Model Slideshow — Fixed Aspect Ratio, Zero Text Overlay */}
        <div
          data-testid="mobile-hero-slideshow"
          data-active-slide={activeSlide.number}
          className="relative w-full h-[566px] overflow-hidden bg-[#DDD4CA]"
        >
          <AnimatePresence mode="sync">
            <motion.img
              key={activeSlide.id}
              src={activeSlide.src}
              alt={activeSlide.alt}
              referrerPolicy="no-referrer"
              initial={{ opacity: 0, scale: 1.01 }}
              animate={{ opacity: 1, scale: 1.04 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 0.65, ease: 'easeInOut' },
                scale: { duration: 2.0, ease: 'easeOut' },
              }}
              className="absolute inset-0 w-full h-full object-cover object-[50%_16%]"
            />
          </AnimatePresence>

          {/* Minimal non-intrusive slide indicator dots at bottom right of photo */}
          <div className="absolute bottom-3.5 right-4 z-10 flex items-center gap-1.5 bg-black/40 backdrop-blur-xs px-2.5 py-1 rounded-full">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Mobile slide ${slide.number}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex ? 'w-5 bg-white' : 'w-1.5 bg-white/55'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Clean Heading, Description and CTA Buttons BELOW the Hero Image */}
        <div className="px-5 pt-6 pb-16 bg-[#FAF8F5] text-left">
          <span className="inline-block text-[10.5px] font-bold uppercase tracking-[0.22em] text-neutral-500 mb-1.5">
            NEW COLLECTION
          </span>
          <h2 className="font-serif-editorial text-[32px] font-semibold leading-[1.12] text-[#111111] tracking-tight">
            Elevate Your Everyday Style
          </h2>
          <p className="mt-2.5 text-[14px] leading-relaxed text-[#44403C]">
            Discover the latest Gen-Z streetwear and oversized fashion.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={onShopNow}
              className="inline-flex items-center justify-center gap-2 bg-[#111111] text-white py-3.5 px-4 rounded-xl text-[13px] font-semibold tracking-wide shadow-sm active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
            >
              <span>Shop Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={onExploreCollection}
              className="inline-flex items-center justify-center gap-2 bg-white text-[#111111] border border-black/15 py-3.5 px-4 rounded-xl text-[13px] font-semibold tracking-wide active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
            >
              <span>Explore Collection</span>
            </button>
          </div>

          {/* Compact Mobile Trust Strip */}
          <div className="mt-6 pt-4 border-t border-black/8 grid grid-cols-3 gap-2 text-center">
            <div className="flex flex-col items-center">
              <Truck className="w-4 h-4 text-[#111111] mb-1" />
              <span className="text-[11px] font-bold text-[#111111]">Free Shipping</span>
              <span className="text-[10px] text-neutral-500">Over $99</span>
            </div>
            <div className="flex flex-col items-center">
              <RotateCcw className="w-4 h-4 text-[#111111] mb-1" />
              <span className="text-[11px] font-bold text-[#111111]">Easy Returns</span>
              <span className="text-[10px] text-neutral-500">30-day policy</span>
            </div>
            <div className="flex flex-col items-center">
              <ShieldCheck className="w-4 h-4 text-[#111111] mb-1" />
              <span className="text-[11px] font-bold text-[#111111]">Secure Pay</span>
              <span className="text-[10px] text-neutral-500">100% protected</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
