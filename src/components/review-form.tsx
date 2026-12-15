"use client";

import { PenLine, Star } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useI18n } from "@/lib/i18n/client";
import { inputClass } from "./contact-form";
import { Button } from "./ui/button";

/**
 * Lets a customer send a review. It goes to the "Reviews" tab of the Google Sheet;
 * the owner copies the approved ones into data/reviews.json. Nothing is published automatically.
 */
export function ReviewForm({ productId }: { productId: string }) {
  const { locale, t } = useI18n();
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error" | "norating">("idle");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!rating) { setStatus("norating"); return; }
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus("loading");
    const res = await fetch("/api/review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, rating, productId, locale }),
    }).catch(() => null);
    setStatus(res?.ok ? "done" : "error");
  }

  if (status === "done") return <p role="status" className="rounded-2xl bg-brand-soft p-4 text-sm font-semibold text-brand-ink">{t.reviews.thanks}</p>;
  if (!open) {
    return (
      <Button variant="outline" onClick={() => setOpen(true)} className="w-full sm:w-auto">
        <PenLine className="size-4" aria-hidden />
        {t.reviews.write}
      </Button>
    );
  }
  const shown = hover || rating;
  return (
    <form onSubmit={submit} className="space-y-3 rounded-2xl border border-line bg-card p-4 sm:p-5">
      <h3 className="font-bold">{t.reviews.formTitle}</h3>
      <fieldset>
        <legend className="mb-1 text-sm font-medium">{t.reviews.rating}</legend>
        <div className="flex" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => { setRating(n); if (status === "norating") setStatus("idle"); }}
              onMouseEnter={() => setHover(n)}
              aria-label={t.reviews.stars(n)}
              aria-pressed={rating === n}
              className="grid size-11 place-items-center"
            >
              <Star className={`size-7 ${n <= shown ? "text-star" : "text-line"}`} fill="currentColor" strokeWidth={0} aria-hidden />
            </button>
          ))}
        </div>
        {status === "norating" && <p className="text-xs font-medium text-danger">{t.reviews.pickRating}</p>}
      </fieldset>
      <div className="grid gap-3 sm:grid-cols-2">
        <input name="name" required maxLength={60} placeholder={t.reviews.name} aria-label={t.reviews.name} className={inputClass} autoComplete="given-name" />
        <input name="city" maxLength={60} placeholder={t.reviews.city} aria-label={t.reviews.city} className={inputClass} autoComplete="address-level2" />
      </div>
      <textarea name="text" required minLength={5} maxLength={1000} rows={4} placeholder={t.reviews.text} aria-label={t.reviews.text} className={inputClass} />
      {/* Honeypot: hidden from people, bots fill it in. */}
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <Button type="submit" disabled={status === "loading"} className="w-full sm:w-auto">
        {status === "loading" ? t.reviews.sending : t.reviews.submit}
      </Button>
      {status === "error" && <p role="alert" className="text-sm font-medium text-danger">{t.reviews.error}</p>}
    </form>
  );
}
