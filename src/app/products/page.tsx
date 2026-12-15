import type { Metadata } from "next";
import Link from "next/link";
import { categories } from "@/lib/config";
import { getI18n } from "@/lib/i18n/server";
import { getProducts } from "@/lib/products";
import { sortProducts } from "@/lib/catalog";
import type { CategoryId } from "@/lib/types";
import { ProductCard } from "@/components/product-card";
import { Container } from "@/components/section";
import { SortSelect } from "@/components/sort-select";

type SearchParams = Promise<{ category?: string; q?: string; sort?: string; min?: string; max?: string }>;

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const { locale, t } = await getI18n();
  const { category } = await searchParams;
  const cat = categories.find((c) => c.id === category);
  return { title: cat ? cat.name[locale] : t.catalog.title, alternates: { canonical: cat ? `/products?category=${cat.id}` : "/products" } };
}

export default async function ProductsPage({ searchParams }: { searchParams: SearchParams }) {
  const { locale, t } = await getI18n();
  const params = await searchParams;
  const category = categories.find((c) => c.id === params.category)?.id as CategoryId | undefined;
  const q = (params.q ?? "").trim().toLowerCase();
  const min = Number(params.min) || 0;
  const max = Number(params.max) || Infinity;

  let list = (await getProducts()).filter((p) => {
    if (category && p.category !== category) return false;
    if (p.price < min || p.price > max) return false;
    if (q) {
      const hay = `${p.title.ar} ${p.title.en} ${p.description.ar} ${p.description.en}`.toLowerCase();
      if (!q.split(/\s+/).every((w) => hay.includes(w))) return false;
    }
    return true;
  });
  list = sortProducts(list, params.sort);

  const qs = (overrides: Record<string, string | undefined>) => {
    const sp = new URLSearchParams();
    const merged = { q: params.q, sort: params.sort, min: params.min, max: params.max, category: params.category, ...overrides };
    Object.entries(merged).forEach(([k, v]) => v && sp.set(k, v));
    const s = sp.toString();
    return s ? `/products?${s}` : "/products";
  };
  const activeCategory = categories.find((c) => c.id === category);
  const title = params.q ? t.catalog.searchFor(params.q) : activeCategory ? activeCategory.name[locale] : t.catalog.title;
  const chip = (active: boolean) =>
    `whitespace-nowrap rounded-xl border px-4 py-2 text-sm font-medium transition ${active ? "border-brand bg-brand text-brand-fg" : "border-line bg-card hover:border-brand"}`;
  const input = "h-10 w-28 rounded-xl border border-line bg-card px-4 outline-none focus:border-brand";

  return (
    <Container className="py-8 sm:py-12">
      <nav aria-label="breadcrumb" className="mb-3 text-sm text-muted">
        <Link href="/" className="hover:text-fg">{t.nav.home}</Link> / <span className="text-fg">{t.nav.shop}</span>
      </nav>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
          <p className="mt-1 text-sm text-muted">{t.catalog.results(list.length)}</p>
        </div>
        <SortSelect />
      </div>

      <div className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
        <Link href={qs({ category: undefined })} className={chip(!category)}>{t.catalog.all}</Link>
        {categories.map((c) => (
          <Link key={c.id} href={qs({ category: c.id })} className={chip(category === c.id)}>{c.name[locale]}</Link>
        ))}
      </div>

      <form action="/products" className="mt-4 flex flex-wrap items-end gap-2 text-sm">
        {category && <input type="hidden" name="category" value={category} />}
        {params.q && <input type="hidden" name="q" value={params.q} />}
        {params.sort && <input type="hidden" name="sort" value={params.sort} />}
        <label className="flex flex-col gap-1">
          <span className="text-xs text-muted">{t.catalog.minPrice}</span>
          <input name="min" type="number" min={0} inputMode="numeric" defaultValue={params.min} className={input} />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-xs text-muted">{t.catalog.maxPrice}</span>
          <input name="max" type="number" min={0} inputMode="numeric" defaultValue={params.max} className={input} />
        </label>
        <button className="h-10 rounded-xl border border-line bg-card px-5 font-semibold hover:border-brand">{t.catalog.apply}</button>
      </form>

      {list.length === 0 ? (
        <div className="mt-16 rounded-2xl border border-dashed border-line p-12 text-center">
          <p className="text-lg font-semibold">{t.catalog.empty}</p>
          <Link href="/products" className="mt-3 inline-block text-sm font-semibold text-brand-ink underline underline-offset-4">{t.catalog.clear}</Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {list.map((p, i) => <ProductCard key={p.id} product={p} locale={locale} t={t} priority={i < 4} />)}
        </div>
      )}
    </Container>
  );
}
