import Link from "next/link";
import { discountPercent } from "@/lib/format";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { getRatingSummary } from "@/lib/reviews";
import type { Locale, Product } from "@/lib/types";
import { HoverImage } from "./hover-image";
import { Price } from "./price";
import { ProductImage } from "./product-image";
import { QuickAdd } from "./quick-add";
import { Rating } from "./rating";

export function ProductCard({ product, locale, t, priority = false }: { product: Product; locale: Locale; t: Dictionary; priority?: boolean }) {
  const pct = discountPercent(product.price, product.compareAtPrice);
  const second = product.images[1];
  const lowStock = product.inStock && product.stockCount !== undefined && product.stockCount <= 10;
  const rating = getRatingSummary(product.id);
  return (
    <div className="group relative flex h-full flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-subtle">
        <Link href={`/products/${product.slug}`} className="absolute inset-0" tabIndex={-1} aria-hidden>
          <ProductImage
            src={product.images[0]}
            alt=""
            fill
            sizes="(min-width: 1024px) 23vw, (min-width: 640px) 33vw, 48vw"
            priority={priority}
            className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
          />
          {second && <HoverImage src={second} />}
        </Link>
        <div className="pointer-events-none absolute start-2.5 top-2.5 flex flex-col items-start gap-1.5">
          {pct !== null && product.inStock && <span className="rounded-lg bg-sale px-2 py-1 text-xs font-bold text-sale-fg shadow-sm">-{pct}%</span>}
          {lowStock && <span className="rounded-lg bg-card/95 px-2 py-1 text-[11px] font-semibold text-danger">{t.product.onlyLeft(product.stockCount!)}</span>}
          {!product.inStock && <span className="rounded-lg bg-fg px-2 py-1 text-xs font-semibold text-bg">{t.product.outOfStock}</span>}
        </div>
        <QuickAdd product={product} />
      </div>
      <div className="flex flex-1 flex-col gap-1.5 px-0.5 pt-3">
        {rating && <Rating value={rating.average} count={rating.count} size={12} />}
        <h3 className="line-clamp-2 text-sm font-medium leading-snug sm:text-[15px]">
          <Link href={`/products/${product.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {product.title[locale]}
          </Link>
        </h3>
        <div className="mt-auto"><Price price={product.price} compareAt={product.compareAtPrice} locale={locale} /></div>
      </div>
    </div>
  );
}
