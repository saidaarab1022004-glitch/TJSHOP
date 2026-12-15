import type { Metadata } from "next";
import Link from "next/link";
import { CircleHelp, MessageCircle, Truck, Wallet } from "lucide-react";
import { FacebookIcon as Facebook } from "@/components/facebook-icon";
import { siteConfig } from "@/lib/config";
import { getI18n } from "@/lib/i18n/server";
import { ContactForm } from "@/components/contact-form";
import { Container, PageHeader } from "@/components/section";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.contact.title, description: t.contact.subtitle, alternates: { canonical: "/contact" } };
}

export default async function ContactPage() {
  const { t } = await getI18n();
  const card = "flex min-h-14 items-center gap-3 rounded-2xl border border-line bg-card p-4 font-semibold transition hover:border-brand";
  const icon = "grid size-10 shrink-0 place-items-center rounded-xl";
  return (
    <>
      <PageHeader title={t.contact.title} subtitle={t.contact.subtitle} />
      <Container className="grid max-w-5xl gap-8 py-10 sm:py-14 md:grid-cols-[1fr_320px]">
        <ContactForm />
        <aside className="space-y-3">
          <h2 className="font-bold">{t.contact.other}</h2>
          {siteConfig.whatsapp && (
            <a href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noopener noreferrer" className={card}>
              <span className={`${icon} bg-[#25d366]/15 text-[#1f9d55]`}><MessageCircle className="size-5" aria-hidden /></span> WhatsApp
            </a>
          )}
          <a href={siteConfig.facebook} target="_blank" rel="noopener noreferrer" className={card}>
            <span className={`${icon} bg-[#1877f2]/10 text-[#1877f2]`}><Facebook className="size-5" /></span> Facebook
          </a>
          <Link href="/faq" className={card}>
            <span className={`${icon} bg-brand-soft text-brand-ink`}><CircleHelp className="size-5" aria-hidden /></span> {t.nav.faq}
          </Link>
          <div className="space-y-3 rounded-2xl bg-subtle p-4 text-sm">
            <p className="flex gap-3"><Wallet className="mt-0.5 size-5 shrink-0 text-brand-ink" aria-hidden /><span><b className="block">{t.product.codTitle}</b><span className="text-muted">{t.product.codText}</span></span></p>
            <p className="flex gap-3"><Truck className="mt-0.5 size-5 shrink-0 text-brand-ink" aria-hidden /><span><b className="block">{t.product.shippingTitle}</b><span className="text-muted">{t.product.shippingText(siteConfig.deliveryDays.min, siteConfig.deliveryDays.max)}</span></span></p>
          </div>
        </aside>
      </Container>
    </>
  );
}
