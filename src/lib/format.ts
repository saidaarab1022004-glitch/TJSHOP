import { siteConfig } from "./config";
import type { Locale } from "./types";

/** Deterministic on server and client (no locale-dependent Intl output) to avoid hydration mismatches. */
export function formatPrice(amount: number, locale: Locale): string {
  const n = Number.isInteger(amount) ? String(amount) : amount.toFixed(2);
  const withSep = n.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return locale === "ar" ? `${withSep} ${siteConfig.currency.ar}` : `${withSep} ${siteConfig.currency.en}`;
}

export function discountPercent(price: number, compareAt: number | null): number | null {
  if (!compareAt || compareAt <= price) return null;
  return Math.round(((compareAt - price) / compareAt) * 100);
}

const optionLabels: Record<string, string> = {
  White: "أبيض", Black: "أسود", Silver: "فضي", "Rose Gold": "ذهبي وردي", Pink: "وردي",
  Green: "أخضر", Beige: "بيج", Grey: "رمادي", Gold: "ذهبي", Blue: "أزرق", Red: "أحمر",
};

/** Variant options are stored in English; this shows them in Arabic when available. */
export function optionLabel(value: string, locale: Locale): string {
  return locale === "ar" ? optionLabels[value] ?? value : value;
}
