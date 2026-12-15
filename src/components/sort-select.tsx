"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { useI18n } from "@/lib/i18n/client";

function SortInner() {
  const { t } = useI18n();
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const options = [
    ["featured", t.catalog.sortFeatured],
    ["price-asc", t.catalog.sortPriceAsc],
    ["price-desc", t.catalog.sortPriceDesc],
    ["discount", t.catalog.sortDiscount],
    ["rating", t.catalog.sortRating],
  ] as const;
  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="text-muted">{t.catalog.sort}</span>
      <select
        value={params.get("sort") ?? "featured"}
        onChange={(e) => {
          const sp = new URLSearchParams(params.toString());
          if (e.target.value === "featured") sp.delete("sort"); else sp.set("sort", e.target.value);
          router.push(`${pathname}${sp.size ? `?${sp}` : ""}`, { scroll: false });
        }}
        className="h-10 rounded-xl border border-line bg-card px-4 font-medium outline-none focus:border-brand"
      >
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </label>
  );
}

export function SortSelect() {
  return <Suspense fallback={null}><SortInner /></Suspense>;
}
