import Link from "next/link";
import { Wallet } from "lucide-react";
import { categories, categoryHref, siteConfig } from "@/lib/config";
import { getI18n } from "@/lib/i18n/server";
import { FacebookIcon } from "./facebook-icon";
import { Logo } from "./logo";
import { NewsletterForm } from "./newsletter-form";

export async function Footer() {
  const { locale, t } = await getI18n();
  const year = new Date().getFullYear();
  const col = "space-y-2.5 text-sm";
  const link = "text-muted transition hover:text-brand-ink";
  return (
    <footer className="mt-20 border-t border-line bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="zellige mb-12 grid items-center gap-6 rounded-3xl bg-night p-6 text-white sm:p-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">{t.newsletter.title}</h2>
            <p className="mt-2 text-sm text-white/75">{t.newsletter.text}</p>
          </div>
          <NewsletterForm />
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          <div className="col-span-2 space-y-4 lg:col-span-1">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-muted">{t.footer.tagline}</p>
            <a href={siteConfig.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex size-10 items-center justify-center rounded-xl border border-line hover:border-brand hover:text-brand-ink" aria-label="Facebook">
              <FacebookIcon className="size-4" />
            </a>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-bold">{t.footer.shop}</h3>
            <ul className={col}>
              <li><Link className={link} href="/products">{t.catalog.title}</Link></li>
              <li><Link className={link} href="/categories">{t.nav.allCategories}</Link></li>
              {categories.map((c) => (
                <li key={c.id}><Link className={link} href={categoryHref(c.id)}>{c.name[locale]}</Link></li>
              ))}
            </ul>
          </div>
          <div className="space-y-10">
            <div>
              <h3 className="mb-4 text-sm font-bold">{t.footer.help}</h3>
              <ul className={col}>
                <li><Link className={link} href="/faq">{t.nav.faq}</Link></li>
                <li><Link className={link} href="/blog">{t.nav.blog}</Link></li>
                <li><Link className={link} href="/contact">{t.nav.contact}</Link></li>
                <li><Link className={link} href="/about">{t.nav.about}</Link></li>
              </ul>
            </div>
            <div className="lg:hidden">
              <h3 className="mb-4 text-sm font-bold">{t.footer.legal}</h3>
              <ul className={col}>
                <li><Link className={link} href="/legal/privacy">{t.footer.privacy}</Link></li>
                <li><Link className={link} href="/legal/terms">{t.footer.terms}</Link></li>
                <li><Link className={link} href="/legal/refund">{t.footer.refund}</Link></li>
              </ul>
            </div>
          </div>
          <div className="hidden lg:block">
            <h3 className="mb-4 text-sm font-bold">{t.footer.legal}</h3>
            <ul className={col}>
              <li><Link className={link} href="/legal/privacy">{t.footer.privacy}</Link></li>
              <li><Link className={link} href="/legal/terms">{t.footer.terms}</Link></li>
              <li><Link className={link} href="/legal/refund">{t.footer.refund}</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>© {year} {siteConfig.name}. {t.footer.rights}.</p>
          <p className="flex items-center gap-2 rounded-xl bg-subtle px-3 py-2 font-medium text-fg">
            <Wallet className="size-4 text-brand-ink" aria-hidden />
            {t.footer.payment}
          </p>
        </div>
      </div>
    </footer>
  );
}
