import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { Review } from "@/lib/types";
import { Carousel } from "./carousel";
import { ReviewCard } from "./review-card";

/** Homepage "What our customers say". Rendered only when real approved reviews exist. */
export function ReviewsCarousel({ reviews, t }: { reviews: Review[]; t: Dictionary }) {
  if (reviews.length === 0) return null;
  return (
    <Carousel label={t.reviews.title} trackClass="gap-3 scroll-px-4 -mx-4 px-4 sm:-mx-6 sm:scroll-px-6 sm:px-6 sm:gap-5" slideClass="w-[85%] sm:w-[46%] lg:w-[calc(33.333%-14px)]">
      {reviews.slice(0, 12).map((r) => (
        <ReviewCard key={r.id} review={r} screenshotLabel={t.reviews.screenshot} closeLabel={t.reviews.close} />
      ))}
    </Carousel>
  );
}
