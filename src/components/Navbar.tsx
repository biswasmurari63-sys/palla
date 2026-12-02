import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Menu, X, Heart } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenCart: () => void;
  onSelectCategory: (cat: string) => void;
  onOpenLookbook: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  wishlistCount,
  searchQuery,
  onSearchChange,
  onOpenCart,
  onSelectCategory,
  onOpenLookbook,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  const handleNavClick = (category: string, sectionId: string) => {
    onSelectCategory(category);
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#E5DDD3]/95 backdrop-blur-md shadow-[0_4px_24px_rgba(0,0,0,0.06)] py-2.5'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-4">
          {/* Left Zone: Brand Logo + FASHION — indicator */}
          <div className="flex items-center gap-6 sm:gap-10">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onSelectCategory('All');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-label="PA'LA PACA Home"
              className="shrink-0 transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-black"
            >
              <BrandLogo theme="dark" size="sm" />
            </a>

            <div className="hidden sm:flex items-center gap-4">
              <span className="text-[11px] font-bold tracking-[0.28em] text-[#111111] uppercase whitespace-nowrap">
                FASHION
              </span>
              <span className="w-8 h-[1.5px] bg-[#111111] inline-block" aria-hidden="true" />
            </div>

            {/* Desktop subtle nav links */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-6 text-[13px] font-medium text-[#222222]"
            >
              <button
                type="button"
                onClick={() => handleNavClick('All', 'categories-section')}
                className="relative py-1 whitespace-nowrap hover:text-black transition-colors group cursor-pointer"
              >
                Collections
                <span className="absolute left-0 bottom-0 w-0 h-[1.5px] bg-black transition-all duration-200 group-hover:w-full" />
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('Oversized', 'bestsellers-section')}
                className="relative py-1 whitespace-nowrap hover:text-black transition-colors group cursor-pointer"
              >
                Oversized
                <span className="absolute left-0 bottom-0 w-0 h-[1.5px] bg-black transition-all duration-200 group-hover:w-full" />
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('Streetwear', 'bestsellers-section')}
                className="relative py-1 whitespace-nowrap hover:text-black transition-colors group cursor-pointer"
              >
                Streetwear
                <span className="absolute left-0 bottom-0 w-0 h-[1.5px] bg-black transition-all duration-200 group-hover:w-full" />
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('Sale', 'promo-section')}
                className="relative py-1 whitespace-nowrap hover:text-black transition-colors group cursor-pointer"
              >
                Spring Sale
                <span className="absolute left-0 bottom-0 w-0 h-[1.5px] bg-black transition-all duration-200 group-hover:w-full" />
              </button>
            </nav>
          </div>

          {/* Right Zone: Search, Bag, Menu */}
          <div className="flex items-center gap-3 sm:gap-5">
            {/* Expandable Search Input */}
            <div className="relative flex items-center">
              <AnimatePresence>
                {searchOpen && (
                  <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 210, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: 'easeOut' }}
                    className="overflow-hidden mr-1.5"
                  >
                    <input
                      ref={searchInputRef}
                      type="search"
                      value={searchQuery}
                      onChange={(e) => {
                        onSearchChange(e.target.value);
                        if (e.target.value.trim()) {
                          const el = document.getElementById('bestsellers-section');
                          if (el && window.scrollY < 300) {
                            el.scrollIntoView({ behavior: 'smooth' });
                          }
                        }
                      }}
                      placeholder="Search graphic tees..."
                      aria-label="Search products"
                      className="w-full bg-white/90 border border-black/15 rounded-full px-3.5 py-1.5 text-xs text-black placeholder:text-neutral-500 focus:outline-none focus:border-black"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="button"
                onClick={() => setSearchOpen((prev) => !prev)}
                aria-label={searchOpen ? 'Close search' : 'Search products'}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#111111] hover:bg-black/5 active:scale-95 transition-all duration-150 cursor-pointer"
              >
                {searchOpen ? <X className="w-[19px] h-[19px]" strokeWidth={2} /> : <Search className="w-[19px] h-[19px]" strokeWidth={2} />}
              </button>
            </div>

            {/* Shopping Bag Icon matching reference design */}
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Shopping bag with ${cartCount} items`}
              className="relative w-9 h-9 rounded-full flex items-center justify-center text-[#111111] hover:bg-black/5 active:scale-95 transition-all duration-150 cursor-pointer group"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="transition-transform duration-200 group-hover:scale-105"
              >
                <path d="M7 7V6a5 5 0 0 1 10 0v1h3.2a1 1 0 0 1 .99 1.14l-1.6 12A2 2 0 0 1 17.6 22H6.4a2 2 0 0 1-1.99-1.86l-1.6-12A1 1 0 0 1 3.8 7H7Zm2 0h6V6a3 3 0 0 0-6 0v1Zm-1.5 4a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm9 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z" />
              </svg>
              <motion.span
                key={cartCount}
                initial={{ scale: 0.7 }}
                animate={{ scale: 1 }}
                className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#111111] text-white text-[10px] font-bold flex items-center justify-center border border-[#E5DDD3] tabular-nums"
              >
                {cartCount}
              </motion.span>
            </button>

            {/* Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#111111] hover:bg-black/5 active:scale-95 transition-all duration-150 cursor-pointer"
            >
              <Menu className="w-[21px] h-[21px]" strokeWidth={2} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Slide-out Navigation Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/45 backdrop-blur-xs z-50"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              aria-label="Navigation Menu"
              className="fixed top-0 right-0 bottom-0 w-[300px] sm:w-[340px] bg-[#FAF8F5] z-50 shadow-2xl flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-black/10">
                  <BrandLogo theme="dark" size="sm" />
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-black/5 transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="mt-6 space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-400 px-3 mb-2">
                    Explore PA&apos;LA PACA
                  </p>
                  {[
                    { label: 'All Collections', cat: 'All', target: 'bestsellers-section' },
                    { label: 'Oversized Graphic Tees', cat: 'Oversized', target: 'bestsellers-section' },
                    { label: 'Gen Z Streetwear', cat: 'Streetwear', target: 'bestsellers-section' },
                    { label: 'Drop Shoulder Collection', cat: 'Drop Shoulder', target: 'bestsellers-section' },
                    { label: 'Shop by Category', cat: 'All', target: 'categories-section' },
                    { label: 'Spring Sale (Up to 50% Off)', cat: 'Sale', target: 'promo-section' },
                  ].map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleNavClick(item.cat, item.target)}
                      className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold text-[#111111] hover:bg-black/5 transition-colors flex items-center justify-between cursor-pointer"
                    >
                      <span>{item.label}</span>
                      <span className="text-neutral-400">→</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-black/10 space-y-3">
                <div className="flex items-center justify-between text-xs text-neutral-600 px-1">
                  <span className="flex items-center gap-1.5">
                    <Heart className="w-3.5 h-3.5 text-black" /> Saved Favorites
                  </span>
                  <span className="font-bold text-black tabular-nums">{wishlistCount}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenLookbook();
                  }}
                  className="w-full py-3 px-4 rounded-xl bg-[#111111] text-white text-xs font-semibold tracking-wider uppercase hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  Watch Campaign Lookbook
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
