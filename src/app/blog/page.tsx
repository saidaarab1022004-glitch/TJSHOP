import type { Metadata } from "next";
import { getPosts } from "@/lib/blog";
import { getI18n } from "@/lib/i18n/server";
import { BlogCard } from "@/components/blog-card";
import { Container, PageHeader } from "@/components/section";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.blog.title, description: t.blog.subtitle, alternates: { canonical: "/blog" } };
}

export default async function BlogPage() {
  const { locale, t } = await getI18n();
  const posts = getPosts();
  return (
    <>
      <PageHeader title={t.blog.title} subtitle={t.blog.subtitle} />
      <Container className="py-10 sm:py-14">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => <BlogCard key={p.slug} post={p} locale={locale} t={t} priority={i < 2} />)}
        </div>
      </Container>
    </>
  );
}
