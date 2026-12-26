"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { Star, X } from "lucide-react";
import type { ProductReview } from "@/lib/data/product-content";
import { HoverFillLayer, useHoverFill } from "@/components/ui/hover-fill";
import { useMounted } from "@/lib/use-mounted";
import { cn } from "@/lib/utils";

const fieldClass =
  "h-12 w-full rounded-xl border border-border bg-card px-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-secondary";

function useDesktopLayout() {
  return React.useSyncExternalStore(
    (onStoreChange) => {
      const media = window.matchMedia("(min-width: 1024px)");
      media.addEventListener("change", onStoreChange);
      return () => media.removeEventListener("change", onStoreChange);
    },
    () => window.matchMedia("(min-width: 1024px)").matches,
    () => false
  );
}

export function WriteReviewDialog({
  open,
  productName,
  sizes,
  onClose,
  onSubmit,
}: {
  open: boolean;
  productName: string;
  sizes?: string[];
  onClose: () => void;
  onSubmit: (review: ProductReview) => void;
}) {
  const mounted = useMounted();
  const desktop = useDesktopLayout();
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const [rating, setRating] = React.useState(0);
  const [hoverRating, setHoverRating] = React.useState(0);
  const [body, setBody] = React.useState("");
  const [size, setSize] = React.useState("");
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [submitted, setSubmitted] = React.useState(false);

  const {
    ref: submitRef,
    hovered: submitHovered,
    fill: submitFill,
    onPointerEnter: onSubmitEnter,
    onPointerLeave: onSubmitLeave,
  } = useHoverFill<HTMLButtonElement>();

  const reset = React.useCallback(() => {
    setRating(0);
    setHoverRating(0);
    setBody("");
    setSize("");
    setErrors({});
    setSubmitted(false);
  }, []);

  const handleClose = React.useCallback(() => {
    reset();
    onClose();
  }, [onClose, reset]);

  React.useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [open, handleClose]);

  const validate = () => {
    const next: Record<string, string> = {};
    if (rating < 1) next.rating = "Choose a star rating.";
    if (body.trim().length < 12) next.body = "Tell us a little more about the product.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    onSubmit({
      id: `local-${Date.now()}`,
      author: "You",
      location: "",
      date: new Date().toISOString().slice(0, 10),
      rating,
      title: "",
      body: body.trim(),
      size: size || undefined,
      verified: false,
    });
    setSubmitted(true);
  };

  if (!mounted) return null;

  const shownRating = hoverRating || rating;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="write-review"
          className="fixed inset-0 z-[120] flex items-end justify-center lg:items-center lg:p-6"
        >
          <motion.div
            aria-hidden
            onClick={handleClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/55 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="write-review-title"
            initial={desktop ? { opacity: 0, y: 16, scale: 0.98 } : { y: "100%" }}
            animate={desktop ? { opacity: 1, y: 0, scale: 1 } : { y: 0 }}
            exit={desktop ? { opacity: 0, y: 16, scale: 0.98 } : { y: "100%" }}
            transition={
              desktop
                ? { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
                : { type: "spring", stiffness: 340, damping: 34 }
            }
            className="relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl bg-background text-foreground shadow-2xl lg:max-h-[min(88vh,720px)] lg:max-w-lg lg:rounded-2xl"
          >
            <div className="flex justify-center pt-3 lg:hidden" aria-hidden>
              <span className="h-1.5 w-12 rounded-full bg-border" />
            </div>

            <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4 lg:px-6">
              <div>
                <h2 id="write-review-title" className="font-heading text-xl">
                  Write a review
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">{productName}</p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={handleClose}
                aria-label="Close review form"
                className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border transition-colors hover:bg-primary hover:text-primary-foreground cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            {submitted ? (
              <div className="px-5 py-10 text-center lg:px-6">
                <p className="font-heading text-2xl">Thank you</p>
                <p className="mt-2 text-sm leading-relaxed text-foreground/80">
                  Your review of {productName} has been added.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-sm font-bold text-primary-foreground cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex min-h-0 flex-1 flex-col">
                <div className="overflow-y-auto px-5 py-5 lg:px-6">
                  <fieldset>
                    <legend className="text-sm font-medium">Your rating</legend>
                    <div
                      className="mt-2 flex items-center gap-1"
                      onMouseLeave={() => setHoverRating(0)}
                    >
                      {[1, 2, 3, 4, 5].map((value) => (
                        <button
                          key={value}
                          type="button"
                          aria-label={`${value} ${value === 1 ? "star" : "stars"}`}
                          aria-pressed={rating === value}
                          onMouseEnter={() => setHoverRating(value)}
                          onFocus={() => setHoverRating(value)}
                          onBlur={() => setHoverRating(0)}
                          onClick={() => {
                            setRating(value);
                            if (errors.rating) {
                              setErrors((current) => {
                                const next = { ...current };
                                delete next.rating;
                                return next;
                              });
                            }
                          }}
                          className="rounded-md p-1 text-secondary cursor-pointer"
                        >
                          <Star
                            className={cn(
                              "size-7",
                              value <= shownRating ? "fill-current" : "text-border"
                            )}
                          />
                        </button>
                      ))}
                    </div>
                    {errors.rating && (
                      <p className="mt-1 text-xs font-medium text-[#b4432a]">{errors.rating}</p>
                    )}
                  </fieldset>

                  <label className="mt-5 block">
                    <span className="mb-1.5 block text-sm font-medium">Your review</span>
                    <textarea
                      value={body}
                      rows={4}
                      onChange={(event) => {
                        setBody(event.target.value);
                        if (errors.body && event.target.value.trim().length >= 12) {
                          setErrors((current) => {
                            const next = { ...current };
                            delete next.body;
                            return next;
                          });
                        }
                      }}
                      className={cn(
                        "min-h-28 w-full resize-none rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-secondary",
                        errors.body && "border-[#b4432a] focus:border-[#b4432a]"
                      )}
                    />
                    {errors.body && (
                      <span className="mt-1 block text-xs font-medium text-[#b4432a]">{errors.body}</span>
                    )}
                  </label>

                  {sizes && sizes.length > 1 && (
                    <label className="mt-4 block">
                      <span className="mb-1.5 block text-sm font-medium">Size purchased</span>
                      <select
                        value={size}
                        onChange={(event) => setSize(event.target.value)}
                        className={fieldClass}
                      >
                        <option value="">Optional</option>
                        {sizes.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </label>
                  )}
                </div>

                <div className="border-t border-border px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] lg:px-6">
                  <button
                    ref={submitRef}
                    type="submit"
                    onPointerEnter={onSubmitEnter}
                    onPointerLeave={onSubmitLeave}
                    className={cn(
                      "relative isolate flex h-12 w-full items-center justify-center overflow-hidden rounded-full bg-primary text-sm font-bold transition-colors cursor-pointer",
                      submitHovered ? "text-secondary-foreground" : "text-primary-foreground"
                    )}
                  >
                    <HoverFillLayer hovered={submitHovered} fill={submitFill} className="bg-secondary" />
                    Submit review
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
