"use client";

import { Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState, type FormEvent } from "react";
import { useI18n } from "@/lib/i18n/client";

function SearchInner({ id }: { id: string }) {
  const { t } = useI18n();
  const router = useRouter();
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  function submit(e: FormEvent) {
    e.preventDefault();
    const value = q.trim();
    router.push(value ? `/products?q=${encodeURIComponent(value)}` : "/products");
  }
  return (
    <form role="search" onSubmit={submit} className="relative">
      <label htmlFor={id} className="sr-only">{t.nav.search}</label>
      <Search className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
      <input
        id={id}
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={t.nav.search}
        className="h-11 w-full rounded-xl border border-line bg-subtle ps-10 pe-4 text-sm outline-none transition placeholder:text-muted focus:border-brand focus:bg-card"
      />
    </form>
  );
}

export function SearchForm({ id = "site-search" }: { id?: string }) {
  return (
    <Suspense fallback={<div className="h-11 rounded-xl border border-line bg-subtle" />}>
      <SearchInner id={id} />
    </Suspense>
  );
}
