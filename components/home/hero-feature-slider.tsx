"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion, type Variants } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { HeroFeature } from "@/lib/data/hero";
import { HoverFillPill } from "@/components/ui/hover-fill";

const AUTO_SLIDE_MS = 5000;

const slideVariants: Variants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? "100%" : "-100%",
  }),
  center: {
    x: "0%",
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? "-100%" : "100%",
  }),
};

export function HeroFeatureSlider({ slides }: { slides: HeroFeature[] }) {
  const [[index, direction], setSlide] = React.useState<[number, number]>([0, 1]);
  const [paused, setPaused] = React.useState(false);

  const count = slides.length;
  const active = slides[index] ?? slides[0];

  const paginate = React.useCallback(
    (dir: 1 | -1) => {
      setSlide(([prev]) => [(prev + dir + count) % count, dir]);
    },
    [count]
  );

  const goTo = (target: number) => {
    setSlide(([prev]) => [target, target >= prev ? 1 : -1]);
  };

  React.useEffect(() => {
    if (paused || count <= 1) return;
    const timer = setInterval(() => paginate(1), AUTO_SLIDE_MS);
    return () => clearInterval(timer);
  }, [paused, count, paginate]);

  if (!active) return null;

  return (
    <MotionConfig reducedMotion="user">
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
        aria-roledescription="carousel"
        aria-label="Featured collections"
        className="group relative min-h-[460px] overflow-hidden rounded-xl bg-primary sm:col-span-2 lg:col-span-1 lg:min-h-0"
      >
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={active.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 will-change-transform"
          >
            <Link href={active.cta.href} className="block h-full w-full">
              <Image
                src={active.image}
                alt={active.title}
                fill
                priority={index === 0}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 pb-14 sm:p-10 sm:pb-12 text-[#faf7f2]">
                <p className="text-xs font-bold tracking-[0.18em] uppercase text-secondary">
                  {active.eyebrow}
                </p>
                <h2 className="font-heading mt-3 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
                  {active.title}
                </h2>
                <HoverFillPill className="mt-6 px-7 py-3 text-sm">
                  {active.cta.label}
                </HoverFillPill>
              </div>
            </Link>
          </motion.div>
        </AnimatePresence>

        {/* Subtle Prev / Next Controls */}
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => paginate(-1)}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 z-20 -translate-y-1/2 inline-flex size-9 items-center justify-center rounded-full bg-black/30 text-[#faf7f2] backdrop-blur-sm opacity-0 transition-all duration-300 hover:bg-secondary hover:text-secondary-foreground group-hover:opacity-100 focus-visible:opacity-100 cursor-pointer"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => paginate(1)}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 z-20 -translate-y-1/2 inline-flex size-9 items-center justify-center rounded-full bg-black/30 text-[#faf7f2] backdrop-blur-sm opacity-0 transition-all duration-300 hover:bg-secondary hover:text-secondary-foreground group-hover:opacity-100 focus-visible:opacity-100 cursor-pointer"
            >
              <ChevronRight className="size-4" />
            </button>

            {/* Indicator Pills */}
            <div
              role="tablist"
              aria-label="Choose a slide"
              className="absolute bottom-5 right-6 z-20 flex items-center gap-2 sm:bottom-8 sm:right-8"
            >
              {slides.map((slide, i) => {
                const isActive = i === index;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Slide ${i + 1}: ${slide.title}`}
                    onClick={() => goTo(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "w-7 bg-secondary"
                        : "w-2 bg-white/50 hover:bg-white/80"
                    }`}
                  />
                );
              })}
            </div>
          </>
        )}
      </div>
    </MotionConfig>
  );
}
