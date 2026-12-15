"use client";

import { Languages } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useI18n } from "@/lib/i18n/client";

export function LocaleSwitch() {
  const { locale, t } = useI18n();
  const router = useRouter();
  const [pending, start] = useTransition();
  function toggle() {
    const next = locale === "ar" ? "en" : "ar";
    document.cookie = `tj-locale=${next}; path=/; max-age=31536000; samesite=lax`;
    start(() => router.refresh());
  }
  return (
    <button
      onClick={toggle}
      disabled={pending}
      aria-label={t.nav.switchLangLabel}
      className="flex h-10 items-center gap-1.5 rounded-xl px-2.5 text-sm font-semibold transition hover:bg-subtle disabled:opacity-60"
    >
      <Languages className="size-4" aria-hidden />
      <span lang={locale === "ar" ? "en" : "ar"}>{t.nav.switchLang}</span>
    </button>
  );
}
