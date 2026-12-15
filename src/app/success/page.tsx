import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { getI18n } from "@/lib/i18n/server";
import { ClearCart } from "@/components/clear-cart";
import { Container } from "@/components/section";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = { title: "✓", robots: { index: false } };

export default async function SuccessPage({ searchParams }: { searchParams: Promise<{ order?: string }> }) {
  const { t } = await getI18n();
  const { order } = await searchParams;
  return (
    <Container className="py-16 sm:py-24">
      <ClearCart />
      <div className="mx-auto max-w-xl rounded-3xl border border-line bg-card p-8 text-center shadow-sm sm:p-12">
        <CheckCircle2 className="mx-auto size-16 text-success" aria-hidden />
        <h1 className="mt-5 text-2xl font-bold sm:text-3xl">{t.success.title}</h1>
        <p className="mt-3 text-muted">{t.success.text}</p>
        {order && (
          <p className="mt-6 inline-block rounded-full bg-subtle px-4 py-2 text-sm">
            {t.success.orderId}: <strong dir="ltr">{order}</strong>
          </p>
        )}
        <div className="mt-8 text-start">
          <h2 className="mb-3 font-bold">{t.success.next}</h2>
          <ol className="space-y-2.5">
            {t.success.steps.map((s, i) => (
              <li key={s} className="flex items-center gap-3 text-sm">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-soft text-xs font-bold text-brand-ink">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
        </div>
        <ButtonLink href="/products" size="lg" className="mt-8 w-full">{t.success.back}</ButtonLink>
      </div>
    </Container>
  );
}
