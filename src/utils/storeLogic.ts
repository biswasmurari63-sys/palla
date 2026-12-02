export interface HeroSlide {
  id: string;
  number: string;
  title: string;
  outfitTag: string;
  src: string;
  alt: string;
}

export interface CircularCategory {
  id: string;
  label: string;
  image?: string;
  isSale?: boolean;
  filterTag: string;
}

export interface CategoryCardItem {
  id: string;
  title: string;
  ctaText: string;
  image: string;
  filterTag: string;
}

export interface ProductItem {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  tags: string[];
  description: string;
  sizes: string[];
}

export interface CartItem {
  product: ProductItem;
  size: string;
  quantity: number;
}

export const HERO_AUTOPLAY_INTERVAL_MS = 2000;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'hero-01',
    number: '01',
    title: 'Main Hero — Signature Oversized Black',
    outfitTag: "PA'LA PACA Core Heavyweight Tee",
    src: '/src/assets/images/hero_01_sharp_1796236678580.jpg',
    alt: "Confident young male fashion model wearing a premium oversized black PA'LA PACA graphic T-shirt in a minimal luxury concrete setting",
  },
  {
    id: 'hero-02',
    number: '02',
    title: 'Urban Streetwear — Violet Wing Graphic',
    outfitTag: 'Gen-Z Graphic Drop Shoulder Tee',
    src: '/src/assets/images/hero_02_sharp_1796236676352.jpg',
    alt: "Male fashion model wearing an oversized dark charcoal PA'LA PACA graphic streetwear T-shirt in modern concrete surroundings",
  },
  {
    id: 'hero-03',
    number: '03',
    title: 'Editorial Fashion — Minimal Ecru Drop',
    outfitTag: 'Architectural Cream Oversized Tee',
    src: '/src/assets/images/hero_03_sharp_1796236678617.jpg',
    alt: "Male fashion model leaning against a minimal architectural concrete wall wearing an oversized cream PA'LA PACA T-shirt",
  },
  {
    id: 'hero-04',
    number: '04',
    title: 'Lifestyle Fashion — Olive Street Armor',
    outfitTag: 'Olive Moss Graphic Streetwear Tee',
    src: '/src/assets/images/hero_04_sharp_1796236678184.jpg',
    alt: "Male fashion model walking in an outdoor modern travertine courtyard wearing an oversized olive green PA'LA PACA graphic T-shirt",
  },
];

export const CIRCULAR_CATEGORIES: CircularCategory[] = [
  {
    id: 'cat-circle-tshirts',
    label: 'T-Shirts',
    image: '/assets/extracted/circle_1_tshirts.png',
    filterTag: 'T-Shirts',
  },
  {
    id: 'cat-circle-hoodies',
    label: 'Hoodies',
    image: '/assets/extracted/circle_2_hoodies.png',
    filterTag: 'Hoodies',
  },
  {
    id: 'cat-circle-oversized',
    label: 'Oversized',
    image: '/assets/extracted/circle_3_oversized.png',
    filterTag: 'Oversized',
  },
  {
    id: 'cat-circle-streetwear',
    label: 'Streetwear',
    image: '/assets/extracted/circle_4_streetwear.png',
    filterTag: 'Streetwear',
  },
  {
    id: 'cat-circle-dropshoulder',
    label: 'Drop Shoulder',
    image: '/assets/extracted/circle_5_dropshoulder.png',
    filterTag: 'Drop Shoulder',
  },
  {
    id: 'cat-circle-jackets',
    label: 'Jackets',
    image: '/assets/extracted/circle_6_jackets.png',
    filterTag: 'Jackets',
  },
  {
    id: 'cat-circle-accessories',
    label: 'Accessories',
    image: '/assets/extracted/circle_7_accessories.png',
    filterTag: 'Accessories',
  },
  {
    id: 'cat-circle-sale',
    label: 'Sale',
    isSale: true,
    filterTag: 'Sale',
  },
];

export const FEATURED_CATEGORIES: CategoryCardItem[] = [
  {
    id: 'feat-mens',
    title: "Men's Collection",
    ctaText: 'Explore Now',
    image: '/src/assets/images/hero_03_sharp_1796236678617.jpg',
    filterTag: "Men's Collection",
  },
  {
    id: 'feat-genz',
    title: 'Gen Z Style',
    ctaText: 'Explore Now',
    image: '/src/assets/images/hero_02_sharp_1796236676352.jpg',
    filterTag: 'Gen Z Style',
  },
  {
    id: 'feat-streetwear',
    title: 'Streetwear Vibes',
    ctaText: 'Explore Now',
    image: '/src/assets/images/hero_04_sharp_1796236678184.jpg',
    filterTag: 'Streetwear Vibes',
  },
  {
    id: 'feat-back',
    title: 'Back Collection',
    ctaText: 'Explore Now',
    image: '/src/assets/images/cat_back_8k_1796236852520.jpg',
    filterTag: 'Back Collection',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'prod-olive-sunflower',
    name: 'Olive Moss Sunflower T-Shirt',
    price: 699,
    originalPrice: 1299,
    rating: 4.6,
    reviews: 124,
    image: '/src/assets/images/prod_olive_sunflower_4k_1796237653843.jpg',
    category: 'Oversized',
    tags: ['All', 'T-Shirts', 'Oversized', "Men's Collection", 'Streetwear Vibes', 'New Arrivals'],
    description: '240 GSM combed cotton oversized drop-shoulder T-shirt in olive moss featuring high-density sunflower botanical typography print.',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'prod-burgundy-sunflower',
    name: 'Burgundy Sunflower T-Shirt',
    price: 699,
    originalPrice: 1299,
    rating: 4.5,
    reviews: 98,
    image: '/src/assets/images/prod_burgundy_sunflower_4k_1796237654786.jpg',
    category: 'Oversized',
    tags: ['All', 'T-Shirts', 'Oversized', 'Gen Z Style', 'Sale', 'New Arrivals'],
    description: 'Rich burgundy heavyweight oversized tee with distressed white block lettering and vibrant sunflower graphic overlay.',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'prod-grey-guardian',
    name: 'Grey Guardian T-Shirt',
    price: 999,
    originalPrice: 1499,
    rating: 4.5,
    reviews: 76,
    image: '/src/assets/images/prod_grey_guardian_4k_1796237655245.jpg',
    category: 'Drop Shoulder',
    tags: ['All', 'T-Shirts', 'Drop Shoulder', 'Hoodies', "Men's Collection", 'Back Collection'],
    description: 'Charcoal slate wash relaxed-fit streetwear tee crafted from breathable terry cotton with bold geometric emblem print.',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'prod-black-romance',
    name: 'Black Romance T-Shirt',
    price: 799,
    originalPrice: 1399,
    rating: 4.7,
    reviews: 112,
    image: '/src/assets/images/prod_black_romance_4k_1796237655684.jpg',
    category: 'Streetwear',
    tags: ['All', 'T-Shirts', 'Streetwear', 'Gen Z Style', 'Back Collection', 'Jackets', 'Sale'],
    description: 'Jet-black oversized boxy fit T-shirt featuring statement lilac-pink puff-ink typography across the chest.',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'prod-street-star',
    name: 'Street Star T-Shirt',
    price: 899,
    originalPrice: 1499,
    rating: 4.6,
    reviews: 90,
    image: '/src/assets/images/prod_street_star_4k_1796237657568.jpg',
    category: 'Streetwear',
    tags: ['All', 'T-Shirts', 'Streetwear', 'Streetwear Vibes', 'Accessories', 'Sale', 'New Arrivals'],
    description: 'Signature Gen-Z graphic tee with chrome-pink star motif on heavyweight jet-black cotton jersey.',
    sizes: ['S', 'M', 'L', 'XL'],
  },
];

export function getNextSlideIndex(currentIndex: number, totalSlides: number): number {
  if (totalSlides <= 0) return 0;
  return (currentIndex + 1) % totalSlides;
}

export function getPrevSlideIndex(currentIndex: number, totalSlides: number): number {
  if (totalSlides <= 0) return 0;
  return (currentIndex - 1 + totalSlides) % totalSlides;
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function addToCart(
  cart: CartItem[],
  product: ProductItem,
  size: string = 'L'
): CartItem[] {
  const existingIndex = cart.findIndex(
    (item) => item.product.id === product.id && item.size === size
  );
  if (existingIndex > -1) {
    return cart.map((item, idx) =>
      idx === existingIndex ? { ...item, quantity: item.quantity + 1 } : item
    );
  }
  return [...cart, { product, size, quantity: 1 }];
}

export function updateCartQuantity(
  cart: CartItem[],
  productId: string,
  size: string,
  delta: number
): CartItem[] {
  return cart
    .map((item) => {
      if (item.product.id === productId && item.size === size) {
        return { ...item, quantity: item.quantity + delta };
      }
      return item;
    })
    .filter((item) => item.quantity > 0);
}

export function calculateCartTotals(cart: CartItem[]): {
  totalItems: number;
  subtotal: number;
  freeShippingUnlocked: boolean;
} {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  return {
    totalItems,
    subtotal,
    freeShippingUnlocked: subtotal >= 999,
  };
}

export function toggleWishlist(wishlistIds: string[], productId: string): string[] {
  if (wishlistIds.includes(productId)) {
    return wishlistIds.filter((id) => id !== productId);
  }
  return [...wishlistIds, productId];
}

export function filterProducts(
  products: ProductItem[],
  options: { category?: string; searchQuery?: string }
): ProductItem[] {
  const category = (options.category || 'All').trim();
  const query = (options.searchQuery || '').trim().toLowerCase();

  return products.filter((product) => {
    const matchesCategory =
      category === 'All' ||
      product.category.toLowerCase() === category.toLowerCase() ||
      product.tags.some((t) => t.toLowerCase() === category.toLowerCase());

    const matchesQuery =
      !query ||
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query) ||
      product.tags.some((t) => t.toLowerCase().includes(query));

    return matchesCategory && matchesQuery;
  });
}

export function validateNewsletterEmail(email: string): {
  valid: boolean;
  error?: string;
} {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter your email address.' };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmed)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  return { valid: true };
}
