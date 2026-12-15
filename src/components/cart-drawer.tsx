"use client";

import { ShoppingBag, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { cartSubtotal, useCart } from "@/lib/cart-store";
import { formatPrice } from "@/lib/format";
import { useI18n } from "@/lib/i18n/client";
import { useHydrated } from "@/lib/use-hydrated";
import { ButtonLink, Button } from "./ui/button";
import { CartLines } from "./cart-lines";
import { FreeShippingBar } from "./free-shipping-bar";

export function CartDrawer() {
  const { locale, t } = useI18n();
  const { items, isOpen, close } = useCart();
  const hydrated = useHydrated();
  const pathname = usePathname();
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => close(), [pathname, close]);
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close]);

  if (!hydrated || !isOpen) return null;
  const subtotal = cartSubtotal(items);

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={t.cart.title}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={close} />
      <div ref={panel} tabIndex={-1} className="absolute inset-y-0 end-0 flex w-full max-w-md flex-col bg-bg shadow-2xl outline-none animate-fade-up">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="text-lg font-bold">{t.cart.title}</h2>
          <button onClick={close} className="grid size-11 place-items-center rounded-full hover:bg-subtle" aria-label={t.nav.close}>
            <X className="size-5" aria-hidden />
          </button>
        </div>
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
            <div className="grid size-16 place-items-center rounded-full bg-subtle"><ShoppingBag className="size-7 text-brand-ink" aria-hidden /></div>
            <p className="text-lg font-semibold">{t.cart.empty}</p>
            <p className="text-sm text-muted">{t.cart.emptyText}</p>
            <Button variant="primary" onClick={close} className="mt-2">{t.cart.continue}</Button>
          </div>
        ) : (
          <>
            <div className="px-5 pt-4"><FreeShippingBar subtotal={subtotal} /></div>
            <div className="flex-1 overflow-y-auto px-5"><CartLines onNavigate={close} /></div>
            <div className="space-y-3 border-t border-line p-5">
              <div className="flex items-center justify-between text-base">
                <span className="text-muted">{t.cart.subtotal}</span>
                <span className="font-bold">{formatPrice(subtotal, locale)}</span>
              </div>
              <ButtonLink href="/checkout" variant="accent" size="lg" className="w-full">{t.cart.checkout}</ButtonLink>
              <ButtonLink href="/cart" variant="outline" className="w-full">{t.cart.viewCart}</ButtonLink>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
