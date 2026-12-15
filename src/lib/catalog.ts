import { discountPercent } from "./format";
import { getRatingSummary } from "./reviews";
import type { Product } from "./types";

/** Shared sorting for the catalog and category pages. "rating" uses real approved reviews only. */
export function sortProducts(list: Product[], sort = "featured"): Product[] {
  return [...list].sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    if (sort === "discount") return (discountPercent(b.price, b.compareAtPrice) ?? 0) - (discountPercent(a.price, a.compareAtPrice) ?? 0);
    if (sort === "rating") {
      const ra = getRatingSummary(a.id);
      const rb = getRatingSummary(b.id);
      return (rb?.average ?? 0) - (ra?.average ?? 0) || (rb?.count ?? 0) - (ra?.count ?? 0);
    }
    // featured: in-stock first, then featured, then file order
    return Number(b.inStock) - Number(a.inStock) || Number(!!b.featured) - Number(!!a.featured);
  });
}
