import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RefreshCcw, Truck, Wallet } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { discountPercent } from "@/lib/format";
import { getI18n } from "@/lib/i18n/server";
import { getCategory, getProductBySlug, getRelatedProducts } from "@/lib/products";
import { AddToCart } from "@/components/add-to-cart";
import { Price } from "@/components/price";
import { ProductCard } from "@/components/product-card";
import { ProductGallery } from "@/components/product-gallery";
import { ProductReviews } from "@/components/product-reviews";
import { Rating } from "@/components/rating";
import { getProductReviews, getRatingSummary } from "@/lib/reviews";
import { Container, SectionHeader } from "@/components/section";
import { TrustBadges } from "@/components/trust-badges";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};
  const { locale } = await getI18n();
  return {
    title: product.title[locale],
    description: product.description[locale].slice(0, 160),
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { title: product.title[locale], description: product.description[locale].slice(0, 160), images: product.images.slice(0, 1) },
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();
  const { locale, t } = await getI18n();
  const related = await getRelatedProducts(product);
  const category = getCategory(product.category);
  const pct = discountPercent(product.price, product.compareAtPrice);
  const reviews = getProductReviews(product.id);
  const summary = getRatingSummary(product.id);
  const lowStock = product.inStock && product.stockCount !== undefined && product.stockCount <= 10;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title[locale],
    description: product.description[locale],
    image: product.images.map((src) => new URL(src, siteConfig.url).toString()),
    sku: product.id,
    category: category?.name[locale],
    brand: { "@type": "Brand", name: siteConfig.name },
    // Only real approved reviews; placeholder ratings are never sent to search engines.
    ...(summary && {
      aggregateRating: { "@type": "AggregateRating", ratingValue: summary.average, reviewCount: summary.count },
      review: reviews.filter((r) => r.text).slice(0, 5).map((r) => ({
        "@type": "Review",
        author: { "@type": "Person", name: r.name },
        datePublished: r.date,
        reviewBody: r.text,
        reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
      })),
    }),
    offers: {
      "@type": "Offer",
      url: `${siteConfig.url}/products/${product.slug}`,
      priceCurrency: siteConfig.currency.code,
      price: product.price,
      availability: product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };

  const info = [
    { icon: Wallet, title: t.product.codTitle, text: t.product.codText },
    { icon: Truck, title: t.product.shippingTitle, text: t.product.shippingText(siteConfig.deliveryDays.min, siteConfig.deliveryDays.max) },
    { icon: RefreshCcw, title: t.product.returnsTitle, text: t.product.returnsText(siteConfig.returnDays) },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Container className="py-6 sm:py-10">
        <nav aria-label="breadcrumb" className="mb-5 flex flex-wrap gap-1 text-sm text-muted">
          <Link href="/" className="hover:text-fg">{t.nav.home}</Link> /
          <Link href="/products" className="hover:text-fg">{t.product.breadcrumbShop}</Link> /
          {category && <><Link href={`/categories/${category.id}`} className="hover:text-fg">{category.name[locale]}</Link> /</>}
          <span className="line-clamp-1 text-fg">{product.title[locale]}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
          <ProductGallery images={product.images} alt={product.title[locale]} />

          <div className="lg:sticky lg:top-24 lg:self-start">
            {category && <p className="text-xs font-semibold uppercase ltr:tracking-[0.2em] text-brand-ink">{category.name[locale]}</p>}
            <h1 className="mt-2 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">{product.title[locale]}</h1>
            {summary && (
              <a href="#reviews" className="mt-3 inline-block"><Rating value={summary.average} count={summary.count} label={t.product.reviews(summary.count)} /></a>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Price price={product.price} compareAt={product.compareAtPrice} locale={locale} size="lg" />
              {pct !== null && <span className="rounded-full bg-sale px-3 py-1 text-sm font-bold text-sale-fg">{t.product.save(pct)}</span>}
            </div>

            <p className={`mt-3 flex items-center gap-2 text-sm font-medium ${product.inStock ? (lowStock ? "text-danger" : "text-success") : "text-muted"}`}>
              <span className={`size-2 rounded-full ${product.inStock ? (lowStock ? "bg-danger" : "bg-success") : "bg-muted"}`} aria-hidden />
              {!product.inStock ? t.product.outOfStock : lowStock ? t.product.onlyLeft(product.stockCount!) : t.product.inStock}
            </p>

            <div className="my-6 h-px bg-line" />
            <AddToCart product={product} />
            <div className="mt-6"><TrustBadges t={t} compact /></div>

            <div className="mt-8 space-y-6">
              <section>
                <h2 className="mb-2 text-base font-bold">{t.product.description}</h2>
                <p className="leading-relaxed text-muted">{product.description[locale]}</p>
              </section>
              <div className="divide-y divide-line rounded-2xl border border-line bg-card">
                {info.map(({ icon: Icon, title, text }) => (
                  <div key={title} className="flex gap-3 p-4">
                    <Icon className="mt-0.5 size-5 shrink-0 text-brand-ink" aria-hidden />
                    <div>
                      <h3 className="text-sm font-bold">{title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <ProductReviews productId={product.id} reviews={reviews} summary={summary} t={t} />

        {related.length > 0 && (
          <section className="mt-20">
            <SectionHeader title={t.product.related} dir={t.dir} />
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {related.map((p) => <ProductCard key={p.id} product={p} locale={locale} t={t} />)}
            </div>
          </section>
        )}
      </Container>
    </>
  );
}
