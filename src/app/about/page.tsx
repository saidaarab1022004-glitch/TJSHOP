import type { Metadata } from "next";
import { about } from "@/lib/content";
import { getI18n } from "@/lib/i18n/server";
import { Container, PageHeader } from "@/components/section";
import { TrustBadges } from "@/components/trust-badges";
import { ButtonLink } from "@/components/ui/button";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getI18n();
  return { title: about[locale].title, description: about[locale].intro, alternates: { canonical: "/about" } };
}

export default async function AboutPage() {
  const { locale, t } = await getI18n();
  const c = about[locale];
  return (
    <>
      <PageHeader title={c.title} subtitle={c.intro} />
      <Container className="max-w-4xl py-12 sm:py-16">
        <div className="grid gap-4 sm:grid-cols-3">
          {c.sections.map((s) => (
            <section key={s.h} className="rounded-2xl border border-line bg-card p-6">
              <h2 className="font-bold">{s.h}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.p}</p>
            </section>
          ))}
        </div>
        <div className="mt-10"><TrustBadges t={t} /></div>
        <div className="mt-10 text-center"><ButtonLink href="/products" size="lg">{t.hero.cta}</ButtonLink></div>
      </Container>
    </>
  );
}
