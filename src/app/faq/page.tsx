import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown, MessageCircle, Send } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { faq } from "@/lib/content";
import { getI18n } from "@/lib/i18n/server";
import { Container, PageHeader } from "@/components/section";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.nav.faq, alternates: { canonical: "/faq" } };
}

export default async function FaqPage() {
  const { locale, t } = await getI18n();
  const items = faq[locale];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHeader title={t.nav.faq} />
      <Container className="max-w-3xl py-12 sm:py-16">
        <div className="space-y-3">
          {items.map((i, idx) => (
            <details key={i.q} open={idx === 0} className="group rounded-2xl border border-line bg-card px-4 transition open:border-brand/60 open:shadow-sm sm:px-5">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold [&::-webkit-details-marker]:hidden">
                {i.q}
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-subtle transition group-open:rotate-180 group-open:bg-brand group-open:text-brand-fg"><ChevronDown className="size-4" aria-hidden /></span>
              </summary>
              <p className="pb-5 leading-relaxed text-muted">{i.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-start gap-4 rounded-3xl bg-brand p-6 text-brand-fg sm:flex-row sm:items-center sm:justify-between sm:p-8 dark:bg-brand-soft dark:text-fg">
          <div>
            <h2 className="text-xl font-bold">{t.faqExtra.still}</h2>
            <p className="mt-1 text-sm opacity-85">{t.faqExtra.stillText}</p>
          </div>
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            {siteConfig.whatsapp && (
              <a href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#25d366] px-5 text-sm font-bold text-[#06301a]">
                <MessageCircle className="size-4" aria-hidden /> WhatsApp
              </a>
            )}
            <Link href="/contact" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-bold text-[#0b5a42]">
              <Send className="size-4" aria-hidden /> {t.faqExtra.contact}
            </Link>
          </div>
        </div>
      </Container>
    </>
  );
}
