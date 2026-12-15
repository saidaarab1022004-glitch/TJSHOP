"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n/client";
import { BrandMark } from "./brand-mark";

type NavLink = { href: string; label: string };

export function MobileMenu({ links, categories }: { links: NavLink[]; categories: NavLink[] }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button onClick={() => setOpen(true)} className="grid size-11 place-items-center rounded-full hover:bg-subtle lg:hidden" aria-label={t.nav.menu} aria-expanded={open}>
        <Menu className="size-5" aria-hidden />
      </button>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label={t.nav.menu}>
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 start-0 flex w-[85%] max-w-sm flex-col gap-6 overflow-y-auto bg-bg p-6 shadow-2xl animate-slide-in [--slide-from:-100%] rtl:[--slide-from:100%]">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-lg font-bold" dir="ltr"><BrandMark className="size-8" /> TJ Store</span>
              <button onClick={() => setOpen(false)} className="grid size-11 place-items-center rounded-full hover:bg-subtle" aria-label={t.nav.close}>
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <nav className="flex flex-col">
              {links.map((l) => (
                <Link key={l.href} href={l.href} className="border-b border-line py-3.5 text-base font-semibold">{l.label}</Link>
              ))}
            </nav>
            <div>
              <p className="mb-3 text-xs font-semibold uppercase ltr:tracking-widest text-muted">{t.nav.categories}</p>
              <div className="flex flex-wrap gap-2">
                {categories.map((c) => (
                  <Link key={c.href} href={c.href} className="rounded-xl border border-line bg-card px-3.5 py-2 text-sm">{c.label}</Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
