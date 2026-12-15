"use client";

import { useState, type FormEvent } from "react";
import { siteConfig } from "@/lib/config";
import { useI18n } from "@/lib/i18n/client";

export function NewsletterForm() {
  const { t } = useI18n();
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    setStatus("loading");
    const res = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "newsletter", email }) }).catch(() => null);
    setStatus(res?.ok ? "done" : "error");
  }
  if (status === "done") {
    return <p className="rounded-2xl bg-white/10 p-4 text-sm font-semibold text-white ring-1 ring-accent/60" role="status">{t.newsletter.success(siteConfig.newsletterCode)}</p>;
  }
  return (
    <form onSubmit={submit} className="flex flex-col gap-2 sm:flex-row">
      <label htmlFor="nl-email" className="sr-only">{t.newsletter.placeholder}</label>
      <input id="nl-email" name="email" type="email" required placeholder={t.newsletter.placeholder} dir="ltr"
        className="h-12 w-full shrink-0 rounded-xl border border-white/20 sm:w-auto sm:flex-1 bg-white/10 px-4 text-sm text-white outline-none placeholder:text-white/60 focus:border-white rtl:text-right" />
      <button disabled={status === "loading"} className="h-12 rounded-xl bg-accent px-6 text-sm font-bold text-accent-fg transition hover:brightness-105 disabled:opacity-60">
        {t.newsletter.submit}
      </button>
      {status === "error" && <p className="text-sm text-[#ffb4a8] sm:basis-full" role="alert">{t.newsletter.error}</p>}
    </form>
  );
}
