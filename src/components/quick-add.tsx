"use client";

import { Check, Plus } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/lib/cart-store";
import { useI18n } from "@/lib/i18n/client";
import type { Product } from "@/lib/types";

/** Card-level add button. Products with variants send the shopper to the product page to choose. */
export function QuickAdd({ product }: { product: Product }) {
  const { t } = useI18n();
  const add = useCart((s) => s.add);
  const [done, setDone] = useState(false);
  if (!product.inStock || product.variants.some((v) => v.options.length > 1)) return null;
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        add({ productId: product.id, slug: product.slug, title: product.title, image: product.images[0], price: product.price, selected: Object.fromEntries(product.variants.map((v) => [v.name.en, v.options[0]])) });
        setDone(true);
        setTimeout(() => setDone(false), 1500);
      }}
      aria-label={`${t.product.addToCart}: ${product.title.en}`}
      className="absolute bottom-3 end-3 z-10 grid size-11 place-items-center rounded-full bg-accent text-accent-fg shadow-lg shadow-black/15 transition hover:brightness-110 active:scale-95"
    >
      {done ? <Check className="size-5" aria-hidden /> : <Plus className="size-5" aria-hidden />}
    </button>
  );
}
