"use client";

import { ShoppingBag } from "lucide-react";
import { cartCount, useCart } from "@/lib/cart-store";
import { useI18n } from "@/lib/i18n/client";
import { useHydrated } from "@/lib/use-hydrated";

export function CartButton() {
  const { t } = useI18n();
  const items = useCart((s) => s.items);
  const open = useCart((s) => s.open);
  const hydrated = useHydrated();
  const count = hydrated ? cartCount(items) : 0;
  return (
    <button onClick={open} className="relative grid size-11 place-items-center rounded-full transition hover:bg-subtle" aria-label={`${t.nav.cart} (${count})`}>
      <ShoppingBag className="size-5" aria-hidden />
      {count > 0 && (
        <span className="absolute -end-0.5 -top-0.5 grid min-w-5 place-items-center rounded-full bg-accent px-1 text-[11px] font-bold leading-5 text-accent-fg">
          {count}
        </span>
      )}
    </button>
  );
}
