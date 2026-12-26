"use client";

import * as React from "react";
import {
  summarizeReviews,
  type ProductReview,
  type ReviewSummary,
} from "@/lib/data/product-content";
import { StarRating } from "@/components/ui/star-rating";
import { WriteReviewDialog } from "@/components/product/detail/write-review-dialog";

const reviewDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function ProductReviews({
  productName,
  sizes,
  reviews,
  summary,
}: {
  productName: string;
  sizes?: string[];
  reviews: ProductReview[];
  summary: ReviewSummary;
}) {
  const [open, setOpen] = React.useState(false);
  const [localReviews, setLocalReviews] = React.useState<ProductReview[]>([]);
  const allReviews = [...localReviews, ...reviews];
  const liveSummary = localReviews.length > 0 ? summarizeReviews(allReviews) : summary;

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="scroll-mt-28 border-t border-border py-14 lg:py-20"
    >
      <div className="grid gap-10 lg:grid-cols-[320px_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="reviews-title" className="font-heading text-2xl sm:text-3xl">
            Customer Reviews
          </h2>

          {liveSummary.count > 0 ? (
            <>
              <div className="mt-5 flex items-end gap-3">
                <span className="font-heading text-5xl leading-none">
                  {liveSummary.average.toFixed(1)}
                </span>
                <div className="pb-1">
                  <StarRating rating={liveSummary.average} />
                  <p className="mt-1 text-xs text-muted-foreground">
                    Based on {liveSummary.count} {liveSummary.count === 1 ? "review" : "reviews"}
                  </p>
                </div>
              </div>

              <ul className="mt-6 space-y-2">
                {([5, 4, 3, 2, 1] as const).map((stars) => {
                  const count = liveSummary.distribution[stars];
                  return (
                    <li key={stars} className="flex items-center gap-3 text-xs">
                      <span className="w-12 shrink-0 font-medium">{stars} stars</span>
                      <span className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                        <span
                          className="block h-full rounded-full bg-secondary"
                          style={{ width: `${(count / liveSummary.count) * 100}%` }}
                        />
                      </span>
                      <span className="w-5 shrink-0 text-right tabular-nums text-muted-foreground">
                        {count}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </>
          ) : (
            <p className="mt-4 text-sm text-muted-foreground">No reviews yet. Be the first.</p>
          )}

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="mt-7 inline-flex h-11 items-center justify-center rounded-full border border-primary px-6 text-sm font-bold transition-colors hover:bg-primary hover:text-primary-foreground dark:border-secondary dark:hover:bg-secondary dark:hover:text-secondary-foreground cursor-pointer"
          >
            Write a review
          </button>
        </div>

        <ul className="divide-y divide-border">
          {allReviews.map((review) => (
            <li key={review.id} className="py-7 first:pt-0 last:pb-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <StarRating rating={review.rating} starClassName="size-3.5" />
                <time dateTime={review.date} className="text-xs text-muted-foreground">
                  {reviewDate.format(new Date(review.date))}
                </time>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-foreground/85">{review.body}</p>
              <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-foreground/70">
                <span className="font-bold text-foreground">{review.author}</span>
                {review.location && <span>{review.location}</span>}
                {review.size && <span>Size purchased: {review.size}</span>}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <WriteReviewDialog
        open={open}
        productName={productName}
        sizes={sizes}
        onClose={() => setOpen(false)}
        onSubmit={(review) => setLocalReviews((current) => [review, ...current])}
      />
    </section>
  );
}
