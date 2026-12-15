import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import { sortProducts } from "@/lib/catalog";
import { categories, categoryHref, categoryImages } from "@/lib/config";
import { getI18n } from "@/lib/i18n/server";
import { getProducts } from "@/lib/products";
import type { CategoryId } from "@/lib/types";
import { CategoryIcon } from "@/components/category-icon";
import { ProductCard } from "@/components/product-card";
import { ProductImage } from "@/components/product-image";
import { Container } from "@/components/section";
import { SortSelect } from "@/components/sort-select";

type Params = Promise<{ id: string }>;
type SearchParams = Promise<{ sort?: string }>;

const find = (id: string) => categories.find((c) => c.id === id);

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { id } = await params;
  const cat = find(id);
  if (!cat) return {};
  const { locale } = await getI18n();
  return { title: cat.name[locale], alternates: { canonical: categoryHref(cat.id) }, openGraph: { images: [categoryImages[cat.id]] } };
}

export default async function CategoryPage({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  const { id } = await params;
  const cat = find(id);
  if (!cat) notFound();
  const { sort } = await searchParams;
  const { locale, t } = await getI18n();
  const list = sortProducts((await getProducts()).filter((p) => p.category === (cat.id as CategoryId)), sort);

  return (
    <>
      <section className="relative overflow-hidden bg-night text-white">
        <ProductImage src={categoryImages[cat.id]} alt="" fill priority sizes="100vw" className="object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/60 to-transparent" />
        <Container className="relative py-12 sm:py-20">
          <nav aria-label="breadcrumb" className="mb-4 text-sm text-white/75">
            <Link href="/" className="hover:text-white">{t.nav.home}</Link> / <Link href="/categories" className="hover:text-white">{t.nav.categories}</Link> / <span className="text-white">{cat.name[locale]}</span>
          </nav>
          <span className="mb-3 grid size-12 place-items-center rounded-2xl bg-white/15 backdrop-blur-md"><CategoryIcon id={cat.id} className="size-6" /></span>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">{cat.name[locale]}</h1>
          <p className="mt-2 text-white/80">{t.catalog.results(list.length)}</p>
        </Container>
      </section>

      <Container className="py-8 sm:py-12">
        {/* Other categories */}
        <div className="no-scrollbar -mx-4 mb-6 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={categoryHref(c.id)}
              aria-current={c.id === cat.id ? "page" : undefined}
              className={`flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border px-4 text-sm font-medium transition ${c.id === cat.id ? "border-brand bg-brand text-brand-fg" : "border-line bg-card hover:border-brand"}`}
            >
              <CategoryIcon id={c.id} className="size-4" />
              {c.name[locale]}
            </Link>
          ))}
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <SortSelect />
          <Link href={`/products?category=${cat.id}`} className="flex h-10 items-center gap-2 rounded-xl border border-line bg-card px-4 text-sm font-semibold hover:border-brand">
            <SlidersHorizontal className="size-4" aria-hidden />
            {t.categoriesPage.filter}
          </Link>
        </div>

        {list.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-line p-12 text-center text-muted">{t.catalog.empty}</p>
        ) : (
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4">
            {list.map((p, i) => <ProductCard key={p.id} product={p} locale={locale} t={t} priority={i < 4} />)}
          </div>
        )}
      </Container>
    </>
  );
}
