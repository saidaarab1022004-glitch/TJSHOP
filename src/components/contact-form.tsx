"use client";

import { useState, type FormEvent } from "react";
import { useI18n } from "@/lib/i18n/client";
import { Button } from "./ui/button";

export const inputClass =
  "w-full rounded-xl border border-line bg-card px-4 py-3 text-sm outline-none transition placeholder:text-muted focus:border-brand aria-[invalid=true]:border-danger";

export function ContactForm() {
  const { t } = useI18n();
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("loading");
    const res = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "contact", ...data }) }).catch(() => null);
    if (res?.ok) { form.reset(); setStatus("done"); } else setStatus("error");
  }
  return (
    <form onSubmit={submit} className="space-y-4 rounded-2xl border border-line bg-card p-5 sm:p-7">
      <div>
        <label htmlFor="c-name" className="mb-1.5 block text-sm font-medium">{t.contact.name}</label>
        <input id="c-name" name="name" required maxLength={100} className={inputClass} />
      </div>
      <div>
        <label htmlFor="c-email" className="mb-1.5 block text-sm font-medium">{t.contact.email}</label>
        <input id="c-email" name="email" required maxLength={150} className={inputClass} />
      </div>
      <div>
        <label htmlFor="c-msg" className="mb-1.5 block text-sm font-medium">{t.contact.message}</label>
        <textarea id="c-msg" name="message" required rows={5} maxLength={2000} className={inputClass} />
      </div>
      <Button type="submit" variant="accent" size="lg" className="w-full" disabled={status === "loading"}>
        {status === "loading" ? t.contact.sending : t.contact.send}
      </Button>
      <div aria-live="polite">
        {status === "done" && <p className="text-sm font-medium text-success">{t.contact.sent}</p>}
        {status === "error" && <p className="text-sm font-medium text-danger">{t.contact.error}</p>}
      </div>
    </form>
  );
}
