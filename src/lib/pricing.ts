import { siteConfig } from "./config";

export interface Totals {
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  discountPercent: number;
}

/** Shared by the cart UI and the order API so both always agree. */
export function computeTotals(subtotal: number, code?: string | null): Totals {
  const pct = code ? siteConfig.discountCodes[code.trim().toUpperCase()] ?? 0 : 0;
  const discount = Math.round(subtotal * pct) / 100;
  const shipping = subtotal === 0 || subtotal >= siteConfig.freeShippingThreshold ? 0 : siteConfig.shippingFee;
  return { subtotal, discount, shipping, total: Math.max(0, subtotal - discount + shipping), discountPercent: pct };
}

export function isValidDiscountCode(code: string): boolean {
  return code.trim().toUpperCase() in siteConfig.discountCodes;
}
