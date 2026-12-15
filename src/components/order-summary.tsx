"use client";

import { formatPrice } from "@/lib/format";
import { useI18n } from "@/lib/i18n/client";
import type { Totals } from "@/lib/pricing";

export function OrderSummaryRows({ totals }: { totals: Totals }) {
  const { locale, t } = useI18n();
  const row = "flex items-center justify-between text-sm";
  return (
    <dl className="space-y-2.5">
      <div className={row}><dt className="text-muted">{t.cart.subtotal}</dt><dd className="font-medium">{formatPrice(totals.subtotal, locale)}</dd></div>
      {totals.discount > 0 && (
        <div className={row}><dt className="text-muted">{t.cart.discount} ({totals.discountPercent}%)</dt><dd className="font-medium text-success">-{formatPrice(totals.discount, locale)}</dd></div>
      )}
      <div className={row}><dt className="text-muted">{t.cart.shipping}</dt><dd className="font-medium">{totals.shipping === 0 ? t.cart.free : formatPrice(totals.shipping, locale)}</dd></div>
      <div className="flex items-center justify-between border-t border-line pt-3 text-base"><dt className="font-bold">{t.cart.total}</dt><dd className="text-xl font-bold">{formatPrice(totals.total, locale)}</dd></div>
    </dl>
  );
}
