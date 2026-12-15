"use client";

import { Check, Loader2, Lock, ShoppingBag } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useCart } from "@/lib/cart-store";
import { formatPrice, optionLabel } from "@/lib/format";
import { useI18n } from "@/lib/i18n/client";
import { computeTotals } from "@/lib/pricing";
import type { Product } from "@/lib/types";
import { inputClass } from "./contact-form";
import { Button } from "./ui/button";
import { Quantity } from "./quantity";

type Field = "name" | "phone" | "city" | "address";

/**
 * Variant pickers, quantity, and the on-page cash-on-delivery order form
 * (the standard pattern for Moroccan COD stores: order without visiting the cart).
 * "Add to cart" stays available for multi-product orders. A sticky bar on phones jumps to the form.
 */
export function AddToCart({ product }: { product: Product }) {
  const { locale, t } = useI18n();
  const add = useCart((s) => s.add);
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const [selected, setSelected] = useState<Record<string, string>>(() =>
    Object.fromEntries(product.variants.map((v) => [v.name.en, v.options[0]])),
  );
  const [added, setAdded] = useState(false);
  const [showSticky, setShowSticky] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const el = formRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setShowSticky(!entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const totals = computeTotals(product.price * qty);

  function addItem() {
    add({ productId: product.id, slug: product.slug, title: product.title, image: product.images[0], price: product.price, selected }, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  async function order(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const next: Partial<Record<Field, string>> = {};
    (["name", "city", "address"] as Field[]).forEach((f) => { if (!data[f]?.trim()) next[f] = t.checkout.required; });
    const phone = (data.phone ?? "").replace(/[\s.-]/g, "");
    if (!phone) next.phone = t.checkout.required;
    else if (!/^\+?\d{9,14}$/.test(phone)) next.phone = t.checkout.invalidPhone;
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(`qo-${Object.keys(next)[0]}`)?.focus();
      return;
    }
    setStatus("loading");
    const res = await fetch("/api/order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, locale, items: [{ productId: product.id, quantity: qty, selected }] }),
    }).catch(() => null);
    const json = res?.ok ? ((await res.json()) as { orderId: string }) : null;
    if (!json) { setStatus("error"); return; }
    router.push(`/success?order=${encodeURIComponent(json.orderId)}`);
  }

  const field = (id: Field, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className={id === "address" ? "sm:col-span-2" : ""}>
      <label htmlFor={`qo-${id}`} className="sr-only">{label}</label>
      <input
        id={`qo-${id}`}
        name={id}
        placeholder={label}
        aria-invalid={!!errors[id]}
        aria-describedby={errors[id] ? `qo-${id}-err` : undefined}
        className={`${inputClass} h-12`}
        {...props}
      />
      {errors[id] && <p id={`qo-${id}-err`} className="mt-1 text-xs font-medium text-danger">{errors[id]}</p>}
    </div>
  );

  return (
    <div className="space-y-6">
      {product.variants.map((v) => (
        <fieldset key={v.name.en}>
          <legend className="mb-2.5 text-sm font-semibold">
            {v.name[locale]}: <span className="font-normal text-muted">{optionLabel(selected[v.name.en], locale)}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {v.options.map((opt) => {
              const active = selected[v.name.en] === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelected((s) => ({ ...s, [v.name.en]: opt }))}
                  className={`h-11 min-w-12 rounded-xl border px-4 text-sm font-medium transition ${active ? "border-brand bg-brand-soft text-brand-ink ring-1 ring-brand" : "border-line bg-card hover:border-brand"}`}
                >
                  {optionLabel(opt, locale)}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}

      <div className="flex items-center gap-3">
        <span className="text-sm font-semibold">{t.product.quantity}</span>
        <Quantity value={qty} onChange={(n) => setQty(Math.max(1, n))} />
      </div>

      {product.inStock ? (
        <form ref={formRef} id="quick-order" onSubmit={order} noValidate className="scroll-mt-32 rounded-2xl border-2 border-brand/25 bg-brand-soft/50 p-4 sm:p-5">
          <h2 className="text-base font-bold">{t.quick.title}</h2>
          <p className="mb-4 mt-0.5 text-sm text-muted">{t.quick.subtitle}</p>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {field("name", t.checkout.fullName, { autoComplete: "name", maxLength: 100 })}
            {field("phone", `${t.checkout.phone} (${t.checkout.phoneHint})`, { type: "tel", inputMode: "tel", autoComplete: "tel", maxLength: 20 })}
            {field("city", t.checkout.city, { autoComplete: "address-level2", maxLength: 60 })}
            {field("address", t.checkout.address, { autoComplete: "street-address", maxLength: 300 })}
          </div>
          <div className="mt-4 flex items-center justify-between text-sm">
            <span className="text-muted">{t.quick.total}</span>
            <span className="text-lg font-bold">{formatPrice(totals.total, locale)}</span>
          </div>
          {totals.shipping === 0 && <p className="text-xs font-medium text-success">{t.cart.gotFree}</p>}
          <Button type="submit" variant="accent" size="lg" className="mt-3 w-full text-base" disabled={status === "loading"}>
            {status === "loading" ? <Loader2 className="size-5 animate-spin" aria-hidden /> : null}
            {status === "loading" ? t.checkout.submitting : t.quick.submit}
          </Button>
          {status === "error" && <p role="alert" className="mt-2 text-sm font-medium text-danger">{t.checkout.error}</p>}
          <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted"><Lock className="size-3.5" aria-hidden />{t.checkout.secure}</p>
        </form>
      ) : (
        <Button size="lg" className="w-full" disabled>{t.product.outOfStock}</Button>
      )}

      {product.inStock && (
        <div className="flex items-center gap-3">
          <span className="h-px flex-1 bg-line" />
          <span className="text-xs text-muted">{t.quick.or}</span>
          <span className="h-px flex-1 bg-line" />
        </div>
      )}
      {product.inStock && (
        <Button size="lg" variant="outline" onClick={addItem} className="w-full">
          {added ? <Check className="size-5" aria-hidden /> : <ShoppingBag className="size-5" aria-hidden />}
          {added ? t.product.added : t.product.addToCart}
        </Button>
      )}
      <p className="sr-only" aria-live="polite">{added ? t.product.added : ""}</p>

      {product.inStock && (
        <div className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-bg/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl transition-transform duration-300 lg:hidden ${showSticky ? "translate-y-0" : "translate-y-full"}`} aria-hidden={!showSticky}>
          <div className="flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs text-muted">{product.title[locale]}</p>
              <p className="text-base font-bold">{formatPrice(product.price * qty, locale)}</p>
            </div>
            <Button
              variant="accent"
              size="lg"
              tabIndex={showSticky ? 0 : -1}
              onClick={() => {
                formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                setTimeout(() => document.getElementById("qo-name")?.focus({ preventScroll: true }), 500);
              }}
            >
              {t.product.buyNow}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
