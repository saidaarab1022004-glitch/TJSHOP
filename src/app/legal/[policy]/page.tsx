import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { policies, type PolicyId } from "@/lib/content";
import { getI18n } from "@/lib/i18n/server";
import { Container, PageHeader } from "@/components/section";

type Params = Promise<{ policy: string }>;
const isPolicy = (p: string): p is PolicyId => p in policies;


export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { policy } = await params;
  if (!isPolicy(policy)) return {};
  const { locale } = await getI18n();
  return { title: policies[policy][locale].title, alternates: { canonical: `/legal/${policy}` } };
}

export default async function PolicyPage({ params }: { params: Params }) {
  const { policy } = await params;
  if (!isPolicy(policy)) notFound();
  const { locale } = await getI18n();
  const p = policies[policy][locale];
  return (
    <>
      <PageHeader title={p.title} subtitle={p.updated} />
      <Container className="max-w-3xl py-12 sm:py-16">
        <div className="space-y-8">
          {p.sections.map((s) => (
            <section key={s.h}>
              <h2 className="text-lg font-bold">{s.h}</h2>
              <p className="mt-2 leading-relaxed text-muted">{s.p}</p>
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
