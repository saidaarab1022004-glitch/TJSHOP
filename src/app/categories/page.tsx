import type { Metadata } from "next";
import Link from "next/link";
import { categories, categoryHref, categoryImages } from "@/lib/config";
import { getI18n } from "@/lib/i18n/server";
import { getProducts } from "@/lib/products";
import { CategoryIcon } from "@/components/category-icon";
import { ProductImage } from "@/components/product-image";
import { Container, PageHeader } from "@/components/section";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.categoriesPage.title, description: t.categoriesPage.subtitle, alternates: { canonical: "/categories" } };
}

export default async function CategoriesPage() {
  const { locale, t } = await getI18n();
  const all = await getProducts();
  return (
    <>
      <PageHeader title={t.categoriesPage.title} subtitle={t.categoriesPage.subtitle} />
      <Container className="py-10 sm:py-14">
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {categories.map((c, i) => {
            const count = all.filter((p) => p.category === c.id).length;
            return (
              <Link
                key={c.id}
                href={categoryHref(c.id)}
                className={`group relative overflow-hidden rounded-3xl bg-subtle ${i === 0 ? "col-span-2 aspect-[2/1] lg:col-span-1 lg:aspect-[4/5]" : "aspect-[4/5]"}`}
              >
                <ProductImage src={categoryImages[c.id]} alt="" fill priority={i < 3} sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 text-white sm:p-5">
                  <div>
                    <span className="mb-2 grid size-9 place-items-center rounded-xl bg-white/20 backdrop-blur-md"><CategoryIcon id={c.id} className="size-4" /></span>
                    <h2 className="text-base font-bold sm:text-xl">{c.name[locale]}</h2>
                    <p className="text-xs text-white/80 sm:text-sm">{t.catalog.results(count)}</p>
                  </div>
                  <span className="hidden rounded-xl bg-accent px-4 py-2 text-sm font-bold text-accent-fg sm:inline-block">{t.categoriesPage.browse}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </>
  );
}
