import type { Category } from "./types";

/** Store-wide settings. Change these values to adjust the store. */
export const siteConfig = {
  name: "TJ STORE",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  currency: { code: "MAD", ar: "درهم", en: "MAD" },
  /** Orders at or above this subtotal ship free. */
  freeShippingThreshold: 299,
  shippingFee: 30,
  /** Discount codes, percent off the subtotal. Checked on the server. */
  discountCodes: { WELCOME10: 10 } as Record<string, number>,
  newsletterCode: "WELCOME10",
  deliveryDays: { min: 2, max: 5 },
  returnDays: 7,
  facebook: "https://web.facebook.com/profile.php?id=61594286433738",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
};

export const categories: Category[] = [
  { id: "electronics", name: { ar: "إلكترونيات", en: "Electronics" } },
  { id: "home", name: { ar: "أثاث ومستلزمات المنزل", en: "Home & Living" } },
  { id: "perfumes", name: { ar: "عطور", en: "Perfumes" } },
  { id: "fashion", name: { ar: "الملابس والأحذية", en: "Clothing & Shoes" } },
  { id: "beauty", name: { ar: "جمال وعناية شخصية", en: "Beauty & Care" } },
];

/** Photo used for each category tile and category page banner. Replace with your own photos. */
export const categoryImages: Record<Category["id"], string> = {
  electronics: "/images/products/watch-1.jpg",
  home: "/images/products/vase-1.jpg",
  perfumes: "/images/products/oud-1.jpg",
  fashion: "/images/products/hoodie-white-1.jpg",
  beauty: "/images/products/serum-1.jpg",
};

export const categoryHref = (id: Category["id"]) => `/categories/${id}`;
