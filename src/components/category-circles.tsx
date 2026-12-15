import Link from "next/link";
import { LayoutGrid } from "lucide-react";
import { categories, categoryHref, categoryImages } from "@/lib/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/types";
import { ProductImage } from "./product-image";

/** Round category shortcuts under the hero: one swipeable row on phones, centered on desktop. */
export function CategoryCircles({ locale, t }: { locale: Locale; t: Dictionary }) {
  const item = "flex w-[76px] shrink-0 snap-start flex-col items-center gap-2 text-center sm:w-24";
  const ring = "relative grid size-[68px] place-items-center overflow-hidden rounded-full bg-subtle ring-2 ring-line transition group-hover:ring-brand sm:size-20";
  return (
    <nav aria-label={t.nav.categories} className="no-scrollbar -mx-4 flex snap-x gap-3 overflow-x-auto scroll-px-4 px-4 py-5 sm:justify-center sm:gap-6">
      {categories.map((c) => (
        <Link key={c.id} href={categoryHref(c.id)} className={`group ${item}`}>
          <span className={ring}>
            <ProductImage src={categoryImages[c.id]} alt="" fill sizes="80px" className="object-cover transition duration-500 group-hover:scale-110" />
          </span>
          <span className="line-clamp-2 text-xs font-semibold leading-tight sm:text-sm">{c.name[locale]}</span>
        </Link>
      ))}
      <Link href="/categories" className={`group ${item}`}>
        <span className={`${ring} bg-brand-soft text-brand-ink`}><LayoutGrid className="size-6" aria-hidden /></span>
        <span className="line-clamp-2 text-xs font-semibold leading-tight sm:text-sm">{t.nav.allCategories}</span>
      </Link>
    </nav>
  );
}
