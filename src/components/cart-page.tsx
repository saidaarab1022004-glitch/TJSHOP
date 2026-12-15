"use client";

import { ShoppingBag } from "lucide-react";
import { cartSubtotal, useCart } from "@/lib/cart-store";
import { useI18n } from "@/lib/i18n/client";
import { computeTotals } from "@/lib/pricing";
import { useHydrated } from "@/lib/use-hydrated";
import { CartLines } from "./cart-lines";
import { FreeShippingBar } from "./free-shipping-bar";
import { OrderSummaryRows } from "./order-summary";
import { TrustBadgesClient } from "./trust-badges-client";
import { ButtonLink } from "./ui/button";

export function CartPageClient() {
  const { t } = useI18n();
  const items = useCart((s) => s.items);
  const hydrated = useHydrated();
  if (!hydrated) return <div className="h-64 animate-pulse rounded-2xl bg-subtle" />;
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-line p-14 text-center">
        <ShoppingBag className="size-10 text-brand-ink" aria-hidden />
        <p className="text-lg font-semibold">{t.cart.empty}</p>
        <p className="text-sm text-muted">{t.cart.emptyText}</p>
        <ButtonLink href="/products" className="mt-2">{t.cart.continue}</ButtonLink>
      </div>
    );
  }
  const subtotal = cartSubtotal(items);
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
      <div className="space-y-4">
        <FreeShippingBar subtotal={subtotal} />
        <div className="rounded-2xl border border-line bg-card px-5"><CartLines /></div>
      </div>
      <aside className="h-fit space-y-5 rounded-2xl border border-line bg-card p-6 lg:sticky lg:top-24">
        <h2 className="text-lg font-bold">{t.checkout.summary}</h2>
        <OrderSummaryRows totals={computeTotals(subtotal)} />
        <ButtonLink href="/checkout" variant="accent" size="lg" className="w-full">{t.cart.checkout}</ButtonLink>
        <TrustBadgesClient />
      </aside>
    </div>
  );
}
