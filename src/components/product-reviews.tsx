import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { RatingSummary } from "@/lib/reviews";
import type { Review } from "@/lib/types";
import { Rating } from "./rating";
import { ReviewCard } from "./review-card";
import { ReviewForm } from "./review-form";

/** Product page reviews: real summary, the approved reviews, and the form to send a new one. */
export function ProductReviews({ productId, reviews, summary, t }: { productId: string; reviews: Review[]; summary: RatingSummary | null; t: Dictionary }) {
  return (
    <section id="reviews" className="mt-16 scroll-mt-28">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">{t.reviews.productTitle}</h2>
          {summary ? (
            <div className="mt-2 flex items-center gap-3">
              <span className="text-3xl font-extrabold">{summary.average.toFixed(1)}</span>
              <div>
                <Rating value={summary.average} hideValue size={18} />
                <p className="text-xs text-muted">{t.reviews.basedOn(summary.count)}</p>
              </div>
            </div>
          ) : (
            <p className="mt-2 text-sm text-muted">{t.reviews.none}</p>
          )}
        </div>
      </div>
      {reviews.length > 0 && (
        <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => <ReviewCard key={r.id} review={r} screenshotLabel={t.reviews.screenshot} closeLabel={t.reviews.close} />)}
        </div>
      )}
      <ReviewForm productId={productId} />
    </section>
  );
}
