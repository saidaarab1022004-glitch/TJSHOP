import Link from "next/link";
import { Clock } from "lucide-react";
import { formatDate, type BlogPost } from "@/lib/blog";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Locale } from "@/lib/types";
import { ProductImage } from "./product-image";

export function BlogCard({ post, locale, t, priority = false }: { post: BlogPost; locale: Locale; t: Dictionary; priority?: boolean }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card transition hover:border-brand/50 hover:shadow-lg">
      <div className="relative aspect-[16/10] overflow-hidden bg-subtle">
        <ProductImage src={post.image} alt="" fill priority={priority} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw" className="object-cover transition duration-700 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="flex items-center gap-2 text-xs text-muted">
          <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
          <span aria-hidden>·</span>
          <Clock className="size-3.5" aria-hidden />
          {t.blog.minutes(post.minutes)}
        </p>
        <h3 className="mt-2 text-lg font-bold leading-snug">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 after:content-['']">{post.title[locale]}</Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{post.excerpt[locale]}</p>
        <span className="mt-auto pt-4 text-sm font-semibold text-brand-ink">{t.blog.readMore}</span>
      </div>
    </article>
  );
}
