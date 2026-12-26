"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { cn } from "@/lib/utils";

const SWIPE_THRESHOLD = 40;

const slide: Variants = {
  enter: (direction: number) => ({ x: direction >= 0 ? "100%" : "-100%" }),
  center: { x: "0%" },
  exit: (direction: number) => ({ x: direction >= 0 ? "-100%" : "100%" }),
};

export function ProductImageHover({
  images,
  alt,
  sizes,
  className,
  indicatorClassName,
  children,
}: {
  images: string[];
  alt: string;
  sizes: string;
  className?: string;
  /** Positions the segment indicator, e.g. to clear a bottom overlay. */
  indicatorClassName?: string;
  /** Overlays (badges, strips) rendered above the images. */
  children?: React.ReactNode;
}) {
  const [[index, direction], setSlide] = React.useState<[number, number]>([0, 1]);
  const [hasInteracted, setHasInteracted] = React.useState(false);
  const touchStart = React.useRef<{ x: number; y: number } | null>(null);

  const count = images.length;
  const multiple = count > 1;

  const goTo = React.useCallback((target: number) => {
    setSlide(([current]) =>
      target === current ? [current, 1] : [target, target > current ? 1 : -1]
    );
  }, []);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!multiple || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = (event.clientX - rect.left) / rect.width;
    const zone = Math.min(count - 1, Math.max(0, Math.floor(ratio * count)));
    if (zone !== index) goTo(zone);
  };

  const handlePointerEnter = (event: React.PointerEvent<HTMLDivElement>) => {
    if (multiple && event.pointerType === "mouse") setHasInteracted(true);
  };

  const handlePointerLeave = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    if (index !== 0) goTo(0);
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    if (!multiple) return;
    const touch = event.touches[0];
    touchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
    setHasInteracted(true);
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    touchStart.current = null;
    const touch = event.changedTouches[0];
    if (!multiple || !start || !touch) return;
    const delta = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    if (Math.abs(delta) < SWIPE_THRESHOLD || Math.abs(delta) < Math.abs(deltaY)) return;
    if (delta < 0 && index < count - 1) goTo(index + 1);
    if (delta > 0 && index > 0) goTo(index - 1);
  };

  return (
    <div
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={cn("group/gallery relative overflow-hidden", className)}
    >
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={index}
          custom={direction}
          variants={slide}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={images[index]}
            alt={index === 0 ? alt : `${alt} (view ${index + 1})`}
            fill
            sizes={sizes}
            className="object-cover object-top transition-transform duration-700 ease-out group-hover/gallery:scale-105"
          />
        </motion.div>
      </AnimatePresence>

      {/* Preload the remaining views after the first interaction */}
      {hasInteracted && (
        <div aria-hidden className="pointer-events-none invisible absolute inset-0">
          {images.map((src, i) =>
            i === index ? null : (
              <Image key={src + i} src={src} alt="" fill sizes={sizes} className="object-cover" />
            )
          )}
        </div>
      )}

      {children}

      {multiple && (
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-x-3 bottom-3 z-10 flex gap-1.5 opacity-0 transition-opacity duration-300 group-hover/gallery:opacity-100",
            hasInteracted && "max-lg:opacity-100",
            indicatorClassName
          )}
        >
          {images.map((src, i) => (
            <span
              key={src + i}
              className={cn(
                "h-[3px] flex-1 rounded-full shadow-sm transition-colors duration-300",
                i === index ? "bg-secondary" : "bg-white/60"
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
