"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getProductImages, type Product } from "@/lib/data/products";
import { BADGE_STYLES } from "@/components/product/product-card";
import { cn } from "@/lib/utils";

const SWIPE_THRESHOLD = 50;
const ZOOM_SCALE = 2;

const slide: Variants = {
  enter: (direction: number) => ({ x: direction >= 0 ? "100%" : "-100%" }),
  center: { x: "0%" },
  exit: (direction: number) => ({ x: direction >= 0 ? "-100%" : "100%" }),
};

export function ProductGallery({ product }: { product: Product }) {
  const images = getProductImages(product);
  const multiple = images.length > 1;
  const [[index, direction], setSlide] = React.useState<[number, number]>([0, 1]);
  const [zoomOrigin, setZoomOrigin] = React.useState<{ x: number; y: number } | null>(null);

  const goTo = (target: number) => {
    const next = (target + images.length) % images.length;
    if (next === index) return;
    setSlide([next, target > index ? 1 : -1]);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    setZoomOrigin({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <div className="flex flex-col-reverse gap-3 lg:sticky lg:top-28 lg:flex-row lg:gap-4">
      {multiple && (
        <div
          role="tablist"
          aria-label="Product images"
          className="flex gap-2.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-col lg:overflow-visible"
        >
          {images.map((src, i) => (
            <button
              key={src + i}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show image ${i + 1} of ${images.length}`}
              onClick={() => goTo(i)}
              className={cn(
                "relative h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-muted transition-all duration-200 cursor-pointer",
                i === index
                  ? "ring-2 ring-primary ring-offset-2 ring-offset-background dark:ring-secondary"
                  : "opacity-60 hover:opacity-100"
              )}
            >
              <Image src={src} alt="" fill sizes="80px" className="object-cover object-top" />
            </button>
          ))}
        </div>
      )}

      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setZoomOrigin(null)}
        className="group/gallery relative aspect-[4/5] w-full min-w-0 overflow-hidden lg:flex-1 rounded-2xl bg-muted lg:cursor-zoom-in"
      >
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={index}
            custom={direction}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            drag={multiple ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.x < -SWIPE_THRESHOLD) goTo(index + 1);
              else if (info.offset.x > SWIPE_THRESHOLD) goTo(index - 1);
            }}
            className="absolute inset-0 touch-pan-y"
          >
            <Image
              src={images[index]}
              alt={index === 0 ? product.name : `${product.name} (view ${index + 1})`}
              fill
              priority={index === 0}
              sizes="(min-width: 1024px) 50vw, 100vw"
              draggable={false}
              style={{
                transformOrigin: zoomOrigin ? `${zoomOrigin.x}% ${zoomOrigin.y}%` : "center",
                transform: zoomOrigin ? `scale(${ZOOM_SCALE})` : "scale(1)",
              }}
              className="object-cover object-top select-none transition-transform duration-200 ease-out"
            />
          </motion.div>
        </AnimatePresence>

        {product.badges.length > 0 && (
          <div className="pointer-events-none absolute left-4 top-4 z-10 flex flex-col items-start gap-1.5">
            {product.badges.map((badge) => (
              <span
                key={badge}
                className={`rounded-full px-3 py-1 text-xs font-bold ${BADGE_STYLES[badge].className}`}
              >
                {BADGE_STYLES[badge].label}
              </span>
            ))}
          </div>
        )}

        {multiple && (
          <>
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Previous image"
              className="absolute left-4 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-foreground shadow-md transition-all duration-300 hover:bg-primary hover:text-primary-foreground lg:opacity-0 lg:group-hover/gallery:opacity-100 cursor-pointer"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Next image"
              className="absolute right-4 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-foreground shadow-md transition-all duration-300 hover:bg-primary hover:text-primary-foreground lg:opacity-0 lg:group-hover/gallery:opacity-100 cursor-pointer"
            >
              <ChevronRight className="size-5" />
            </button>
            <span className="pointer-events-none absolute bottom-4 right-4 z-10 rounded-full bg-background/90 px-3 py-1 text-xs font-bold tabular-nums text-foreground shadow-sm">
              {index + 1} / {images.length}
            </span>
          </>
        )}
      </div>
    </div>
  );
}
