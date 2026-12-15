"use client";

import { Trash2 } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/lib/cart-store";
import { formatPrice, optionLabel } from "@/lib/format";
import { useI18n } from "@/lib/i18n/client";
import { ProductImage } from "./product-image";
import { Quantity } from "./quantity";

export function CartLines({ onNavigate }: { onNavigate?: () => void }) {
  const { locale, t } = useI18n();
  const items = useCart((s) => s.items);
  const setQuantity = useCart((s) => s.setQuantity);
  const remove = useCart((s) => s.remove);
  return (
    <ul className="divide-y divide-line">
      {items.map((item) => (
        <li key={item.key} className="flex gap-3 py-4">
          <Link href={`/products/${item.slug}`} onClick={onNavigate} className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-subtle">
            <ProductImage src={item.image} alt={item.title[locale]} fill sizes="80px" className="object-cover" />
          </Link>
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <div className="flex items-start justify-between gap-2">
              <Link href={`/products/${item.slug}`} onClick={onNavigate} className="line-clamp-2 text-sm font-semibold leading-snug">
                {item.title[locale]}
              </Link>
              <button onClick={() => remove(item.key)} className="grid size-10 shrink-0 place-items-center rounded-full text-muted hover:bg-subtle hover:text-danger" aria-label={t.cart.remove}>
                <Trash2 className="size-4" aria-hidden />
              </button>
            </div>
            {Object.values(item.selected).length > 0 && (
              <p className="text-xs text-muted">{Object.values(item.selected).map((v) => optionLabel(v, locale)).join(" / ")}</p>
            )}
            <div className="mt-auto flex items-center justify-between gap-2">
              <Quantity small value={item.quantity} onChange={(n) => setQuantity(item.key, n)} />
              <span className="text-sm font-bold">{formatPrice(item.price * item.quantity, locale)}</span>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
