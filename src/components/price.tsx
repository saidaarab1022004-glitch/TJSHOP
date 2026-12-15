import { discountPercent, formatPrice } from "@/lib/format";
import type { Locale } from "@/lib/types";

export function Price({ price, compareAt, locale, size = "md" }: { price: number; compareAt: number | null; locale: Locale; size?: "md" | "lg" }) {
  const pct = discountPercent(price, compareAt);
  return (
    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
      <span className={size === "lg" ? "text-3xl font-bold tracking-tight" : "text-base font-bold"}>{formatPrice(price, locale)}</span>
      {pct !== null && compareAt && (
        <span className={`text-muted line-through ${size === "lg" ? "text-lg" : "text-sm"}`}>
          <span className="sr-only">{locale === "ar" ? "السعر السابق" : "Was"} </span>
          {formatPrice(compareAt, locale)}
        </span>
      )}
    </div>
  );
}
