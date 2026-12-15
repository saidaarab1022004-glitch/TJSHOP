"use client";

import { Lock } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { cartSubtotal, useCart } from "@/lib/cart-store";
import { formatPrice, optionLabel } from "@/lib/format";
import { useI18n } from "@/lib/i18n/client";
import { computeTotals, isValidDiscountCode } from "@/lib/pricing";
import { useHydrated } from "@/lib/use-hydrated";
import { inputClass } from "./contact-form";
import { OrderSummaryRows } from "./order-summary";
import { ProductImage } from "./product-image";
import { Button, ButtonLink } from "./ui/button";

type Field = "name" | "phone" | "city" | "address";

export function CheckoutForm() {
  const { locale, t } = useI18n();
  const router = useRouter();
  const items = useCart((s) => s.items);
  const hydrated = useHydrated();
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [codeInput, setCodeInput] = useState("");
  const [code, setCode] = useState<string | null>(null);
  const [codeError, setCodeError] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

  if (!hydrated) return <div className="h-96 animate-pulse rounded-2xl bg-subtle" />;
  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-line p-12 text-center">
        <p className="font-semibold">{t.checkout.emptyCart}</p>
        <ButtonLink href="/products" className="mt-4">{t.cart.continue}</ButtonLink>
      </div>
    );
  }

  const totals = computeTotals(cartSubtotal(items), code);

  function applyCode() {
    if (isValidDiscountCode(codeInput)) { setCode(codeInput.trim().toUpperCase()); setCodeError(false); }
    else { setCode(null); setCodeError(true); }
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const next: Partial<Record<Field, string>> = {};
    (["name", "city", "address"] as Field[]).forEach((f) => { if (!data[f]?.trim()) next[f] = t.checkout.required; });
    const phone = (data.phone ?? "").replace(/[\s.-]/g, "");
    if (!phone) next.phone = t.checkout.required;
    else if (!/^\+?\d{9,14}$/.test(phone)) next.phone = t.checkout.invalidPhone;
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(`co-${Object.keys(next)[0]}`)?.focus();
      return;
    }
    setStatus("loading");
    const res = await fetch("/api/order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, code, locale, items: items.map((i) => ({ productId: i.productId, quantity: i.quantity, selected: i.selected })) }),
    }).catch(() => null);
    const json = res?.ok ? ((await res.json()) as { orderId: string }) : null;
    if (!json) { setStatus("error"); return; }
    router.push(`/success?order=${encodeURIComponent(json.orderId)}`);
  }

  const field = (id: Field, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={`co-${id}`} className="mb-1.5 block text-sm font-medium">{label}</label>
      <input id={`co-${id}`} name={id} aria-invalid={!!errors[id]} aria-describedby={errors[id] ? `co-${id}-err` : undefined} className={inputClass} {...props} />
      {errors[id] && <p id={`co-${id}-err`} className="mt-1 text-xs font-medium text-danger">{errors[id]}</p>}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="grid gap-8 lg:grid-cols-[1fr_400px]">
      <div className="space-y-4 rounded-2xl border border-line bg-card p-5 sm:p-7">
        {field("name", t.checkout.fullName, { autoComplete: "name", maxLength: 100 })}
        {field("phone", t.checkout.phone, { type: "tel", inputMode: "tel", autoComplete: "tel", placeholder: t.checkout.phoneHint, dir: "ltr", maxLength: 20, className: `${inputClass} rtl:text-right` })}
        {field("city", t.checkout.city, { autoComplete: "address-level2", maxLength: 60 })}
        {field("address", t.checkout.address, { autoComplete: "street-address", maxLength: 300 })}
        <div>
          <label htmlFor="co-notes" className="mb-1.5 block text-sm font-medium">{t.checkout.notes}</label>
          <textarea id="co-notes" name="notes" rows={3} maxLength={500} className={inputClass} />
        </div>
        <p className="flex items-center gap-2 text-xs text-muted"><Lock className="size-3.5" aria-hidden />{t.checkout.secure}</p>
      </div>

      <aside className="h-fit space-y-5 rounded-2xl border border-line bg-card p-5 sm:p-6 lg:sticky lg:top-24">
        <h2 className="text-lg font-bold">{t.checkout.summary}</h2>
        <ul className="space-y-3">
          {items.map((i) => (
            <li key={i.key} className="flex items-center gap-3">
              <div className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-subtle">
                <ProductImage src={i.image} alt="" fill sizes="56px" className="object-cover" />
                <span className="absolute -end-0 -top-0 grid size-5 place-items-center rounded-bl-lg bg-fg text-[10px] font-bold text-bg">{i.quantity}</span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="line-clamp-1 text-sm font-medium">{i.title[locale]}</p>
                {Object.values(i.selected).length > 0 && <p className="text-xs text-muted">{Object.values(i.selected).map((v) => optionLabel(v, locale)).join(" / ")}</p>}
              </div>
              <span className="text-sm font-semibold">{formatPrice(i.price * i.quantity, locale)}</span>
            </li>
          ))}
        </ul>

        <div>
          <label htmlFor="co-code" className="mb-1.5 block text-sm font-medium">{t.checkout.code}</label>
          <div className="flex gap-2">
            <input id="co-code" value={codeInput} onChange={(e) => setCodeInput(e.target.value)} dir="ltr" className={`${inputClass} uppercase`} />
            <Button type="button" variant="outline" onClick={applyCode} className="shrink-0">{t.checkout.applyCode}</Button>
          </div>
          <p aria-live="polite" className="mt-1 text-xs font-medium">
            {code && <span className="text-success">{t.checkout.codeApplied(totals.discountPercent)}</span>}
            {codeError && <span className="text-danger">{t.checkout.codeInvalid}</span>}
          </p>
        </div>

        <OrderSummaryRows totals={totals} />
        <Button type="submit" variant="accent" size="lg" className="w-full text-base" disabled={status === "loading"}>
          {status === "loading" ? t.checkout.submitting : t.checkout.submit}
        </Button>
        {status === "error" && <p role="alert" className="text-sm font-medium text-danger">{t.checkout.error}</p>}
      </aside>
    </form>
  );
}
