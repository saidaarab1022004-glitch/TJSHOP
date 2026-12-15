import type { Review } from "@/lib/types";
import { Rating } from "./rating";
import { ScreenshotButton } from "./screenshot-button";

/** One real customer review: text, or a screenshot of the customer's own message. */
export function ReviewCard({ review, screenshotLabel, closeLabel }: { review: Review; screenshotLabel: string; closeLabel: string }) {
  return (
    <figure className="flex h-full flex-col rounded-2xl border border-line bg-card p-5">
      <Rating value={review.rating} hideValue />
      {review.text && <blockquote className="mt-3 line-clamp-6 flex-1 text-sm leading-relaxed">{review.text}</blockquote>}
      {review.image && (
        <ScreenshotButton src={review.image} label={screenshotLabel} closeLabel={closeLabel} className="mt-3" />
      )}
      <figcaption className="mt-4 flex items-center gap-2 text-sm">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-soft font-bold text-brand-ink" aria-hidden>
          {review.name.trim().charAt(0).toUpperCase()}
        </span>
        <span className="min-w-0">
          <span className="block truncate font-semibold">{review.name}</span>
          {review.city && <span className="block truncate text-xs text-muted">{review.city}</span>}
        </span>
      </figcaption>
    </figure>
  );
}
