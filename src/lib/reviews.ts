import data from "@data/reviews.json";
import type { Product, Review } from "./types";

/**
 * Reviews come only from data/reviews.json: real customer reviews the owner approved
 * (submitted through the review form, which lands in the "Reviews" tab of the Google Sheet).
 * Ratings shown anywhere on the site are computed from these, never from placeholder numbers.
 */
const reviews = (data as Review[])
  .filter((r) => r.name && r.rating >= 1 && r.rating <= 5 && (r.text || r.image))
  .sort((a, b) => b.date.localeCompare(a.date));

export type RatingSummary = { average: number; count: number };

export function getReviews(): Review[] {
  return reviews;
}

export function getProductReviews(productId: string): Review[] {
  return reviews.filter((r) => r.productId === productId);
}

export function getRatingSummary(productId: string): RatingSummary | null {
  const list = getProductReviews(productId);
  if (list.length === 0) return null;
  const average = list.reduce((sum, r) => sum + r.rating, 0) / list.length;
  return { average: Math.round(average * 10) / 10, count: list.length };
}

/** Real rating summary for every product that has approved reviews, keyed by product id. */
export function getRatingSummaries(products: Product[]): Record<string, RatingSummary> {
  const out: Record<string, RatingSummary> = {};
  for (const p of products) {
    const s = getRatingSummary(p.id);
    if (s) out[p.id] = s;
  }
  return out;
}
