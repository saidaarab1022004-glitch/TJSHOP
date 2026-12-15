import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { formatDate, getPost, getPosts } from "@/lib/blog";
import { siteConfig } from "@/lib/config";
import { getI18n } from "@/lib/i18n/server";
import { getProductBySlug } from "@/lib/products";
import type { Product } from "@/lib/types";
import { BlogCard } from "@/components/blog-card";
import { ProductCard } from "@/components/product-card";
import { ProductImage } from "@/components/product-image";
import { Container, SectionHeader } from "@/components/section";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const { locale } = await getI18n();
  return {
    title: post.title[locale],
    description: post.excerpt[locale],
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title[locale], description: post.excerpt[locale], images: [post.image], publishedTime: post.date },
  };
}

export default async function BlogPostPage({ params }: { params: Params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const { locale, t } = await getI18n();
  const products = (await Promise.all(post.products.map((s) => getProductBySlug(s)))).filter((p): p is Product => !!p);
  const more = getPosts().filter((p) => p.slug !== post.slug).slice(0, 3);
  const Back = t.dir === "rtl" ? ArrowRight : ArrowLeft;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title[locale],
    description: post.excerpt[locale],
    image: new URL(post.image, siteConfig.url).toString(),
    datePublished: post.date,
    author: { "@type": "Organization", name: siteConfig.name },
    publisher: { "@type": "Organization", name: siteConfig.name },
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <article>
        <Container className="max-w-3xl pt-8 sm:pt-12">
          <Link href="/blog" className="inline-flex h-11 items-center gap-2 text-sm font-semibold text-brand-ink">
            <Back className="size-4" aria-hidden />
            {t.blog.back}
          </Link>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{post.title[locale]}</h1>
          <p className="mt-3 flex items-center gap-2 text-sm text-muted">
            <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
            <span aria-hidden>·</span>
            <Clock className="size-4" aria-hidden />
            {t.blog.minutes(post.minutes)}
          </p>
          <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-3xl bg-subtle">
            <ProductImage src={post.image} alt="" fill priority sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
          </div>
          <p className="mt-8 text-lg leading-relaxed">{post.excerpt[locale]}</p>
          <div className="mt-6 space-y-6">
            {post.body[locale].map((b, i) => (
              <section key={i}>
                {b.h && <h2 className="mb-2 text-xl font-bold">{b.h}</h2>}
                <p className="leading-relaxed text-muted">{b.p}</p>
              </section>
            ))}
          </div>
        </Container>
      </article>

      {products.length > 0 && (
        <Container className="mt-14">
          <SectionHeader title={t.blog.products} href="/products" linkLabel={t.home.viewAll} dir={t.dir} />
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
            {products.map((p) => <ProductCard key={p.id} product={p} locale={locale} t={t} />)}
          </div>
        </Container>
      )}

      {more.length > 0 && (
        <Container className="mt-14">
          <SectionHeader title={t.blog.more} href="/blog" linkLabel={t.home.viewAll} dir={t.dir} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((p) => <BlogCard key={p.slug} post={p} locale={locale} t={t} />)}
          </div>
        </Container>
      )}
    </>
  );
}
