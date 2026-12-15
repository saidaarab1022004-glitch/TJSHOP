import { Headphones, PhoneCall, RefreshCcw, ShoppingCart, Truck, Wallet, ClipboardList, PackageCheck } from "lucide-react";
import { getPosts } from "@/lib/blog";
import { discountPercent } from "@/lib/format";
import { getI18n } from "@/lib/i18n/server";
import { getFeaturedProducts, getProducts } from "@/lib/products";
import { getReviews } from "@/lib/reviews";
import { BlogCard } from "@/components/blog-card";
import { CategoryCircles } from "@/components/category-circles";
import { HeroSlider, type Slide } from "@/components/hero-slider";
import { ProductCard } from "@/components/product-card";
import { ProductImage } from "@/components/product-image";
import { PromoSlider } from "@/components/promo-slider";
import { Rail, RailItem } from "@/components/rail";
import { ReviewsCarousel } from "@/components/reviews-carousel";
import { Container, SectionHeader } from "@/components/section";
import { ButtonLink } from "@/components/ui/button";

const slideImages: { image: string; position?: string }[] = [
  { image: "/images/hero/shopping.jpg", position: "center 40%" },
  { image: "/images/hero/home.jpg" },
  { image: "/images/hero/fashion.jpg", position: "center 30%" },
  { image: "/images/hero/souk.jpg" },
];

export default async function HomePage() {
  const { locale, t } = await getI18n();
  const [featured, all] = await Promise.all([getFeaturedProducts(), getProducts()]);
  const slides: Slide[] = t.slides.map((s, i) => ({ ...s, ...slideImages[i] }));
  const deals = all
    .filter((p) => p.inStock && discountPercent(p.price, p.compareAtPrice))
    .sort((a, b) => (discountPercent(b.price, b.compareAtPrice) ?? 0) - (discountPercent(a.price, a.compareAtPrice) ?? 0))
    .slice(0, 4);
  const newest = [...all].reverse().filter((p) => p.inStock).slice(0, 8);
  const reviews = getReviews();
  const posts = getPosts().slice(0, 3);
  const valueIcons = [Wallet, Truck, RefreshCcw, Headphones];
  const stepIcons = [ShoppingCart, ClipboardList, PhoneCall, PackageCheck];

  return (
    <>
      <HeroSlider slides={slides} label={t.home.featuredTitle} dir={t.dir} />

      <Container><CategoryCircles locale={locale} t={t} /></Container>

      {/* Trust strip: one swipeable row on phones */}
      <section className="border-y border-line bg-card">
        <Container>
          <ul className="no-scrollbar -mx-4 flex snap-x gap-2 overflow-x-auto scroll-px-4 px-4 py-3 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:px-0 lg:py-5">
            {t.values.map((v, i) => {
              const Icon = valueIcons[i];
              return (
                <li key={v.title} className="flex w-[78%] shrink-0 snap-start items-center gap-3 rounded-2xl bg-subtle p-3 sm:w-[45%] lg:w-auto lg:bg-transparent lg:p-0">
                  <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand text-brand-fg"><Icon className="size-5" aria-hidden /></div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold">{v.title}</h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted">{v.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* Best sellers */}
      <section className="py-12 sm:py-16">
        <Container>
          <SectionHeader title={t.home.featuredTitle} href="/products" linkLabel={t.home.viewAll} dir={t.dir} />
          <Rail label={t.home.featuredTitle}>
            {featured.map((p, i) => <RailItem key={p.id}><ProductCard product={p} locale={locale} t={t} priority={i < 2} /></RailItem>)}
          </Rail>
        </Container>
      </section>

      {/* Promo banners slider */}
      <section className="pb-12 sm:pb-16">
        <Container><PromoSlider products={all} locale={locale} t={t} /></Container>
      </section>

      {/* Deals */}
      {deals.length > 0 && (
        <section className="pb-12 sm:pb-16">
          <Container>
            <SectionHeader title={t.homeExtra.dealsTitle} href="/products?sort=discount" linkLabel={t.home.viewAll} dir={t.dir} />
            <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
              {deals.map((p) => <ProductCard key={p.id} product={p} locale={locale} t={t} />)}
            </div>
          </Container>
        </section>
      )}

      {/* COD band with how-it-works */}
      <section id="how" className="zellige scroll-mt-28 bg-brand py-12 text-white sm:py-16 dark:bg-brand-soft">
        <Container>
          <div className="mb-8 max-w-2xl">
            <p className="text-sm font-bold text-[#fcd34d]">{t.home.howTitle}</p>
            <h2 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight sm:text-4xl">{t.homeExtra.codBandTitle}</h2>
            <p className="mt-3 text-sm text-white/85 sm:text-base">{t.homeExtra.codBandText}</p>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {t.home.howSteps.map((s, i) => {
              const Icon = stepIcons[i];
              return (
                <li key={s.title} className="flex items-start gap-3 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 sm:flex-col sm:p-5">
                  <div className="relative grid size-11 shrink-0 place-items-center rounded-xl bg-white text-[#0b5a42]">
                    <Icon className="size-5" aria-hidden />
                    <span className="absolute -end-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-accent text-[11px] font-bold text-accent-fg" aria-hidden>{i + 1}</span>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold sm:text-base">{s.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/80 sm:text-sm">{s.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* New arrivals */}
      <section className="py-12 sm:py-16">
        <Container>
          <SectionHeader title={t.homeExtra.newTitle} href="/products" linkLabel={t.home.viewAll} dir={t.dir} />
          <Rail label={t.homeExtra.newTitle}>
            {newest.map((p) => <RailItem key={p.id}><ProductCard product={p} locale={locale} t={t} /></RailItem>)}
          </Rail>
        </Container>
      </section>

      {/* Customer reviews: only real, approved reviews from data/reviews.json; hidden while there are none */}
      {reviews.length > 0 && (
        <section className="pb-12 sm:pb-16">
          <Container>
            <SectionHeader title={t.reviews.title} eyebrow={t.reviews.note} dir={t.dir} />
            <ReviewsCarousel reviews={reviews} t={t} />
          </Container>
        </section>
      )}

      {/* Blog */}
      {posts.length > 0 && (
        <section className="pb-12 sm:pb-16">
          <Container>
            <SectionHeader title={t.nav.blog} eyebrow={t.blog.subtitle} href="/blog" linkLabel={t.home.viewAll} dir={t.dir} />
            <div className="no-scrollbar -mx-4 flex snap-x gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 lg:grid-cols-3">
              {posts.map((p) => <div key={p.slug} className="w-[82%] shrink-0 snap-start sm:w-auto"><BlogCard post={p} locale={locale} t={t} /></div>)}
            </div>
          </Container>
        </section>
      )}

      <section>
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-night text-white">
            <ProductImage src="/images/hero/zellige.jpg" alt="" fill sizes="(min-width: 1280px) 1280px, 100vw" className="object-cover opacity-25" />
            <div className="relative flex flex-col items-start justify-between gap-6 p-7 sm:flex-row sm:items-center sm:p-12">
              <div>
                <h2 className="text-2xl font-extrabold sm:text-3xl">{t.slides[0].title}</h2>
                <p className="mt-2 text-white/80">{t.slides[0].text}</p>
              </div>
              <ButtonLink href="/products" size="lg" variant="accent" className="shrink-0">{t.hero.cta}</ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
