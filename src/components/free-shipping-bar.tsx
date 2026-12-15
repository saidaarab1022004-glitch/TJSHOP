"use client";

import { Truck } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { formatPrice } from "@/lib/format";
import { useI18n } from "@/lib/i18n/client";

export function FreeShippingBar({ subtotal }: { subtotal: number }) {
  const { locale, t } = useI18n();
  const left = Math.max(0, siteConfig.freeShippingThreshold - subtotal);
  const pct = Math.min(100, (subtotal / siteConfig.freeShippingThreshold) * 100);
  return (
    <div className="rounded-xl border border-line bg-subtle p-3">
      <p className="mb-2 flex items-center gap-2 text-sm font-medium">
        <Truck className="size-4 text-brand-ink" aria-hidden />
        {left > 0 ? t.cart.awayFromFree(formatPrice(left, locale)) : t.cart.gotFree}
      </p>
      <div className="h-2 overflow-hidden rounded-full bg-line" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full rounded-full bg-brand transition-[width] duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
