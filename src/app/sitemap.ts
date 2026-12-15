import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";
import { categories, categoryHref, siteConfig } from "@/lib/config";
import { getProducts } from "@/lib/products";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url;
  const staticPaths = ["", "/products", "/categories", "/blog", "/about", "/contact", "/faq", "/legal/privacy", "/legal/terms", "/legal/refund"];
  const products = await getProducts();
  return [
    ...staticPaths.map((p) => ({ url: `${base}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.6 })),
    ...categories.map((c) => ({ url: `${base}${categoryHref(c.id)}`, changeFrequency: "weekly" as const, priority: 0.7 })),
    ...getPosts().map((p) => ({ url: `${base}/blog/${p.slug}`, lastModified: p.date, changeFrequency: "monthly" as const, priority: 0.5 })),
    ...products.map((p) => ({ url: `${base}/products/${p.slug}`, changeFrequency: "weekly" as const, priority: 0.8, images: p.images.map((i) => `${base}${i}`) })),
  ];
}
