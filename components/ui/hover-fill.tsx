"use client";

import * as React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const fillTransition = { duration: 0.45, ease: [0.22, 1, 0.36, 1] } as const;

export interface HoverFillState {
  x: number;
  y: number;
  r: number;
}

export function useHoverFill<T extends HTMLElement = HTMLElement>() {
  const ref = React.useRef<T | null>(null);
  const [fill, setFill] = React.useState<HoverFillState>({ x: 0, y: 0, r: 0 });
  const [hovered, setHovered] = React.useState(false);

  const measure = React.useCallback((event: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      r: Math.hypot(rect.width, rect.height),
    };
  }, []);

  const onPointerEnter = React.useCallback(
    (event: React.PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const point = measure(event);
      if (point) setFill(point);
      setHovered(true);
    },
    [measure]
  );

  const onPointerLeave = React.useCallback(
    (event: React.PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const point = measure(event);
      if (point) setFill(point);
      setHovered(false);
    },
    [measure]
  );

  return { ref, hovered, fill, onPointerEnter, onPointerLeave };
}

export function HoverFillLayer({
  hovered,
  fill,
  className,
}: {
  hovered: boolean;
  fill: HoverFillState;
  className?: string;
}) {
  return (
    <motion.span
      aria-hidden
      initial={false}
      animate={{
        clipPath: `circle(${hovered ? fill.r : 0}px at ${fill.x}px ${fill.y}px)`,
      }}
      transition={fillTransition}
      className={cn("pointer-events-none absolute inset-0 -z-10", className)}
    />
  );
}

export function HoverFillPill({
  children,
  className,
  fillClassName = "bg-secondary",
}: {
  children: React.ReactNode;
  className?: string;
  fillClassName?: string;
}) {
  const { ref, hovered, fill, onPointerEnter, onPointerLeave } =
    useHoverFill<HTMLSpanElement>();

  return (
    <span
      ref={ref}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      className={cn(
        "relative isolate inline-flex items-center justify-center overflow-hidden rounded-full bg-[#faf7f2] font-semibold text-primary shadow-sm transition-colors duration-300",
        hovered && "text-secondary-foreground",
        className
      )}
    >
      <HoverFillLayer hovered={hovered} fill={fill} className={fillClassName} />
      {children}
    </span>
  );
}
