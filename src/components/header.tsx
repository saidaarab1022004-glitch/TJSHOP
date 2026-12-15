import Link from "next/link";
import { getI18n } from "@/lib/i18n/server";
import { categories, categoryHref } from "@/lib/config";
import { Logo } from "./logo";
import { CartButton } from "./cart-button";
import { LocaleSwitch } from "./locale-switch";
import { ThemeToggle } from "./theme-toggle";
import { SearchForm } from "./search-form";
import { MobileMenu } from "./mobile-menu";
import { CategoryIcon } from "./category-icon";

export async function Header() {
  const { locale, t } = await getI18n();
  const links = [
    { href: "/", label: t.nav.home },
    { href: "/products", label: t.nav.shop },
    { href: "/categories", label: t.nav.allCategories },
    { href: "/blog", label: t.nav.blog },
    { href: "/about", label: t.nav.about },
    { href: "/faq", label: t.nav.faq },
    { href: "/contact", label: t.nav.contact },
  ];
  const cats = categories.map((c) => ({ href: categoryHref(c.id), label: c.name[locale] }));
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-3 sm:gap-4 sm:px-6 lg:h-[72px]">
        <MobileMenu links={links} categories={cats} />
        <Logo compact />
        <div className="mx-4 hidden max-w-xl flex-1 md:block"><SearchForm id="search-desktop" /></div>
        <div className="ms-auto flex items-center">
          <LocaleSwitch />
          <ThemeToggle />
          <CartButton />
        </div>
      </div>
      {/* Category bar (desktop) */}
      <nav aria-label={t.nav.categories} className="hidden border-t border-line lg:block">
        <div className="mx-auto flex h-12 max-w-7xl items-center gap-1 px-6 text-sm">
          <Link href="/products" className="rounded-lg px-3 py-1.5 font-semibold text-brand-ink hover:bg-brand-soft">{t.catalog.all}</Link>
          {categories.map((c) => (
            <Link key={c.id} href={categoryHref(c.id)} className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium text-muted transition hover:bg-subtle hover:text-fg">
              <CategoryIcon id={c.id} className="size-4" />
              {c.name[locale]}
            </Link>
          ))}
          <span className="ms-auto hidden gap-1 whitespace-nowrap xl:flex">
            {links.slice(3).map((l) => (
              <Link key={l.href} href={l.href} className="rounded-lg px-3 py-1.5 text-muted hover:text-fg">{l.label}</Link>
            ))}
          </span>
        </div>
      </nav>
      <div className="px-3 pb-3 md:hidden"><SearchForm id="search-mobile" /></div>
    </header>
  );
}
