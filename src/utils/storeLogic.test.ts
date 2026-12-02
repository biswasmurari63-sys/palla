import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HERO_SLIDES,
  HERO_AUTOPLAY_INTERVAL_MS,
  PRODUCTS,
  getNextSlideIndex,
  getPrevSlideIndex,
  addToCart,
  updateCartQuantity,
  calculateCartTotals,
  toggleWishlist,
  filterProducts,
  validateNewsletterEmail,
} from './storeLogic';

test('hero slideshow has 4 campaign images and 2000ms interval', () => {
  assert.equal(HERO_SLIDES.length, 4);
  assert.equal(HERO_AUTOPLAY_INTERVAL_MS, 2000);
  assert.equal(getNextSlideIndex(0, 4), 1);
  assert.equal(getNextSlideIndex(3, 4), 0);
  assert.equal(getPrevSlideIndex(0, 4), 3);
});

test('cart operations add, increment, decrement, and calculate totals accurately', () => {
  const oliveTee = PRODUCTS[0];
  let cart = addToCart([], oliveTee, 'L');
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 1);

  cart = addToCart(cart, oliveTee, 'L');
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 2);

  const totals = calculateCartTotals(cart);
  assert.equal(totals.totalItems, 2);
  assert.equal(totals.subtotal, 1398);
  assert.equal(totals.freeShippingUnlocked, true);

  cart = updateCartQuantity(cart, oliveTee.id, 'L', -2);
  assert.equal(cart.length, 0);
});

test('wishlist toggles product IDs cleanly', () => {
  let list = toggleWishlist([], 'prod-olive-sunflower');
  assert.deepEqual(list, ['prod-olive-sunflower']);
  list = toggleWishlist(list, 'prod-olive-sunflower');
  assert.deepEqual(list, []);
});

test('filterProducts filters by category and search query', () => {
  const all = filterProducts(PRODUCTS, { category: 'All', searchQuery: '' });
  assert.equal(all.length, 5);

  const sunflower = filterProducts(PRODUCTS, { searchQuery: 'Sunflower' });
  assert.equal(sunflower.length, 2);

  const sale = filterProducts(PRODUCTS, { category: 'Sale' });
  assert.ok(sale.length >= 2);
});

test('validateNewsletterEmail rejects empty or malformed emails and accepts valid ones', () => {
  assert.equal(validateNewsletterEmail('').valid, false);
  assert.equal(validateNewsletterEmail('not-an-email').valid, false);
  assert.equal(validateNewsletterEmail('vip@palapaca.com').valid, true);
});
