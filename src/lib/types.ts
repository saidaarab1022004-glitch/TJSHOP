export type Locale = "ar" | "en";

/** Text stored in both store languages. */
export type LocalizedText = Record<Locale, string>;

export interface Variant {
  name: LocalizedText;
  options: string[];
}

export interface Product {
  id: string;
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  price: number;
  compareAtPrice: number | null;
  images: string[];
  category: CategoryId;
  variants: Variant[];
  rating: number;
  reviewCount: number;
  inStock: boolean;
  /** Optional honest stock count; shows "Only X left" when low. */
  stockCount?: number;
  featured?: boolean;
}

export type CategoryId = "electronics" | "home" | "perfumes" | "fashion" | "beauty";

export interface Category {
  id: CategoryId;
  name: LocalizedText;
}

export interface CartItem {
  /** productId + chosen variant options, so the same product in two sizes is two lines. */
  key: string;
  productId: string;
  slug: string;
  title: LocalizedText;
  image: string;
  price: number;
  selected: Record<string, string>;
  quantity: number;
}

/**
 * A real customer review, approved by the owner and copied into data/reviews.json.
 * Never add reviews that a customer did not actually write.
 */
export interface Review {
  id: string;
  /** Product the review is about; leave out for a general store review. */
  productId?: string;
  name: string;
  city?: string;
  /** 1 to 5. */
  rating: number;
  text: string;
  /** Optional screenshot of the real message (WhatsApp, Instagram...), in public/images/reviews/. */
  image?: string;
  /** ISO date, e.g. "2026-12-14". */
  date: string;
}
