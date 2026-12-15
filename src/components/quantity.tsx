"use client";

import { Minus, Plus } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";

export function Quantity({ value, onChange, small = false }: { value: number; onChange: (n: number) => void; small?: boolean }) {
  const { t } = useI18n();
  const btn = `grid place-items-center rounded-full transition hover:bg-subtle ${small ? "size-9" : "size-11"}`;
  return (
    <div className={`inline-flex items-center rounded-full border border-line bg-card ${small ? "h-10" : "h-12"} px-0.5`}>
      <button type="button" className={btn} onClick={() => onChange(value - 1)} aria-label={t.cart.decrease}>
        <Minus className="size-3.5" aria-hidden />
      </button>
      <span className="min-w-8 text-center text-sm font-semibold tabular-nums" aria-live="polite">{value}</span>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} aria-label={t.cart.increase} disabled={value >= 99}>
        <Plus className="size-3.5" aria-hidden />
      </button>
    </div>
  );
}
