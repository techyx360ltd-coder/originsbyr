"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getTestimonials } from "@/lib/data/testimonials";

const testimonials = getTestimonials();

export function ClientTestimonials({ title = "Clients Love Us" }: { title?: string }) {
  const scrollerRef = React.useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = React.useState(false);
  const [canNext, setCanNext] = React.useState(true);

  const updateButtons = React.useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  React.useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    updateButtons();
    el.addEventListener("scroll", updateButtons, { passive: true });
    window.addEventListener("resize", updateButtons);
    return () => {
      el.removeEventListener("scroll", updateButtons);
      window.removeEventListener("resize", updateButtons);
    };
  }, [updateButtons]);

  const scrollByCard = (direction: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLLIElement>("li");
    const step = card ? card.offsetWidth + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: step * direction, behavior: "smooth" });
  };

  return (
    <section
      aria-labelledby="client-testimonials-title"
      className="w-full overflow-hidden bg-accent py-14 lg:py-20"
    >
      <div className="mx-auto mb-8 flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <h2
          id="client-testimonials-title"
          className="font-heading text-2xl text-foreground sm:text-3xl"
        >
          {title}
        </h2>

        <div className="flex items-center gap-2">
          {(
            [
              { dir: -1, label: "Previous testimonials", enabled: canPrev, Icon: ChevronLeft },
              { dir: 1, label: "Next testimonials", enabled: canNext, Icon: ChevronRight },
            ] as const
          ).map(({ dir, label, enabled, Icon }) => (
            <motion.button
              key={label}
              type="button"
              onClick={() => scrollByCard(dir)}
              disabled={!enabled}
              whileTap={enabled ? { scale: 0.9 } : undefined}
              aria-label={label}
              className="inline-flex size-10 items-center justify-center rounded-full border border-foreground/20 text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground disabled:pointer-events-none disabled:opacity-35 cursor-pointer dark:hover:border-secondary dark:hover:bg-secondary dark:hover:text-secondary-foreground"
            >
              <Icon className="size-4" />
            </motion.button>
          ))}
        </div>
      </div>

      <ul
        ref={scrollerRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-smooth px-4 py-1 sm:px-6 lg:px-[max(2rem,calc((100%_-_80rem)/2_+_2rem))] lg:scroll-px-[max(2rem,calc((100%_-_80rem)/2_+_2rem))] scroll-px-4 sm:scroll-px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {testimonials.map((testimonial, index) => (
          <motion.li
            key={testimonial.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: "spring", stiffness: 260, damping: 30, delay: Math.min(index, 3) * 0.08 }}
            className="flex w-[86%] max-w-[440px] shrink-0 snap-start flex-col rounded-xl bg-background p-4 shadow-sm sm:w-[440px] sm:p-5"
          >
            <figure className="flex flex-1 gap-4">
              <div className="flex-1">
                <figcaption className="text-base font-bold text-foreground">
                  {testimonial.name}
                </figcaption>
                <blockquote className="mt-4 text-sm font-semibold leading-relaxed text-foreground">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
              </div>

              <div className="relative h-[120px] w-[96px] shrink-0 overflow-hidden rounded-lg bg-muted sm:h-[130px] sm:w-[110px]">
                <Image
                  src={testimonial.photo}
                  alt={`${testimonial.name} wearing Origins by R`}
                  fill
                  sizes="110px"
                  className="object-cover"
                />
              </div>
            </figure>

            <div className="mt-5 border-t border-border pt-4">
              <Link
                href={`/product/${testimonial.product.slug}`}
                className="group inline-flex items-center gap-3"
              >
                <span className="relative size-11 shrink-0 overflow-hidden rounded-md bg-muted">
                  <Image
                    src={testimonial.product.image}
                    alt={testimonial.product.name}
                    fill
                    sizes="44px"
                    className="object-cover object-top"
                  />
                </span>
                <span className="text-sm font-medium text-foreground underline-offset-4 decoration-secondary group-hover:underline">
                  {testimonial.product.name}
                </span>
              </Link>
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
