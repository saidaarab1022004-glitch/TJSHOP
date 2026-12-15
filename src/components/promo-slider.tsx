import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { discountPercent, formatPrice } from "@/lib/format";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale, Product } from "@/lib/types";
import { Carousel } from "./carousel";
import { ProductImage } from "./product-image";

type Banner = { key: string; eyebrow: string; title: string; text: string; cta: string; href: string; image: string; tone: string; button: string };

/**
 * Mid-page promo banners. Every claim comes from real store data:
 * the discount is the largest real discount in the catalog, the free-shipping amount comes from config.
 */
export function PromoSlider({ products, locale, t }: { products: Product[]; locale: Locale; t: Dictionary }) {
  const deals = products
    .filter((p) => p.inStock && discountPercent(p.price, p.compareAtPrice))
    .sort((a, b) => (discountPercent(b.price, b.compareAtPrice) ?? 0) - (discountPercent(a.price, a.compareAtPrice) ?? 0));
  const best = deals[0];
  const pick = (slug: string, fallback: number) => (products.find((p) => p.slug.includes(slug)) ?? products[fallback] ?? products[0]).images[0];

  const banners: Banner[] = [];
  if (best) {
    banners.push({
      key: "deals",
      ...t.promo.deals,
      title: t.promo.deals.title(discountPercent(best.price, best.compareAtPrice)!),
      href: "/products?sort=discount",
      image: best.images[0],
      tone: "bg-gradient-to-br from-[#b91c1c] to-[#d4430c]",
      button: "bg-white text-[#9a1a1a]",
    });
  }
  banners.push({
    key: "shipping",
    ...t.promo.shipping,
    title: t.promo.shipping.title(formatPrice(siteConfig.freeShippingThreshold, locale)),
    href: "/products",
    image: pick("lamp", 1),
    tone: "bg-gradient-to-br from-[#0b5a42] to-[#0f6b4f]",
    button: "bg-white text-[#0b5a42]",
  });
  banners.push({
    key: "cod",
    ...t.promo.cod,
    href: "/faq",
    image: pick("oud", 2),
    tone: "bg-gradient-to-br from-[#111827] to-[#0b2a22]",
    button: "bg-accent text-accent-fg",
  });

  return (
    <Carousel label={t.homeExtra.dealsTitle} trackClass="gap-3 scroll-px-4 -mx-4 px-4 sm:-mx-6 sm:scroll-px-6 sm:px-6 sm:gap-5" slideClass="w-[88%] sm:w-[70%] lg:w-[calc(50%-10px)]">
      {banners.map((b) => (
        <Link key={b.key} href={b.href} className={`group relative flex h-full min-h-[200px] overflow-hidden rounded-3xl text-white ${b.tone}`}>
          <div className="relative z-10 flex w-[62%] flex-col justify-center p-5 sm:p-7">
            <p className="text-xs font-bold uppercase ltr:tracking-wider text-white/80">{b.eyebrow}</p>
            <h3 className="mt-1.5 text-xl font-extrabold leading-tight sm:text-2xl">{b.title}</h3>
            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/80 sm:text-sm">{b.text}</p>
            <span className={`mt-4 inline-flex h-10 w-fit items-center rounded-xl px-4 text-sm font-bold transition group-hover:brightness-95 ${b.button}`}>{b.cta}</span>
          </div>
          <div className="absolute inset-y-0 end-0 w-[42%]">
            <ProductImage src={b.image} alt="" fill sizes="(min-width: 1024px) 20vw, 40vw" className="object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent rtl:bg-gradient-to-l" />
          </div>
        </Link>
      ))}
    </Carousel>
  );
}
