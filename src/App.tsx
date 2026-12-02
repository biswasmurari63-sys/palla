/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CircularCategoryBar } from './components/CircularCategoryBar';
import { CategoryGridSection } from './components/CategoryGridSection';
import { PromoBannersSection } from './components/PromoBannersSection';
import { BestSellersSection } from './components/BestSellersSection';
import { FooterSection } from './components/FooterSection';
import { CartDrawer } from './components/CartDrawer';
import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { LookbookModal } from './components/LookbookModal';
import {
  PRODUCTS,
  ProductItem,
  CartItem,
  addToCart,
  updateCartQuantity,
  calculateCartTotals,
  toggleWishlist,
  filterProducts,
} from './utils/storeLogic';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLookbookOpen, setIsLookbookOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const filteredProducts = useMemo(
    () => filterProducts(PRODUCTS, { category: activeCategory, searchQuery }),
    [activeCategory, searchQuery]
  );

  const { totalItems } = useMemo(() => calculateCartTotals(cart), [cart]);

  const handleAddToCart = (product: ProductItem, size: string = 'L') => {
    setCart((prev) => addToCart(prev, product, size));
  };

  const handleUpdateQuantity = (productId: string, size: string, delta: number) => {
    setCart((prev) => updateCartQuantity(prev, productId, size, delta));
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) => toggleWishlist(prev, productId));
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCategory = (category: string) => {
    setActiveCategory(category);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#111111]">
        <Navbar
          cartCount={totalItems}
          wishlistCount={wishlistIds.length}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenCart={() => setIsCartOpen(true)}
          onSelectCategory={handleSelectCategory}
          onOpenLookbook={() => setIsLookbookOpen(true)}
        />

        <main className="flex-1">
          <HeroSection
            onShopNow={() => {
              setActiveCategory('All');
              scrollToSection('bestsellers-section');
            }}
            onExploreCollection={() => scrollToSection('categories-section')}
            onWatchLookbook={() => setIsLookbookOpen(true)}
          />

          <CircularCategoryBar
            activeCategory={activeCategory}
            onSelectCategory={handleSelectCategory}
          />

          <CategoryGridSection
            activeCategory={activeCategory}
            onSelectCategory={handleSelectCategory}
          />

          <PromoBannersSection
            onShopSale={() => {
              setActiveCategory('Sale');
              scrollToSection('bestsellers-section');
            }}
            onExploreNewArrivals={() => {
              setActiveCategory('New Arrivals');
              scrollToSection('bestsellers-section');
            }}
          />

          <BestSellersSection
            products={filteredProducts}
            activeCategory={activeCategory}
            searchQuery={searchQuery}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onResetFilters={() => {
              setActiveCategory('All');
              setSearchQuery('');
            }}
            onSelectProduct={(p) => setSelectedProduct(p)}
          />
        </main>

        <FooterSection onSelectCategory={handleSelectCategory} />

        <CartDrawer
          isOpen={isCartOpen}
          cart={cart}
          onClose={() => setIsCartOpen(false)}
          onUpdateQuantity={handleUpdateQuantity}
          onClearCart={() => setCart([])}
        />

        <ProductQuickViewModal
          product={selectedProduct}
          isWishlisted={
            selectedProduct ? wishlistIds.includes(selectedProduct.id) : false
          }
          onClose={() => setSelectedProduct(null)}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
        />

        <LookbookModal
          isOpen={isLookbookOpen}
          onClose={() => setIsLookbookOpen(false)}
          onShopLook={() => {
            setActiveCategory('All');
            scrollToSection('bestsellers-section');
          }}
        />
      </div>
    </MotionConfig>
  );
}
