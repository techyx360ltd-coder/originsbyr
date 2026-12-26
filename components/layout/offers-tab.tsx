"use client";

import * as React from "react";
import Link from "next/link";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
} from "motion/react";
import { Gift, X } from "lucide-react";
import { OFFERS_TAB } from "@/lib/data/hero";
import { HoverFillLayer, useHoverFill } from "@/components/ui/hover-fill";

type Side = "left" | "right";

const snapSpring = { type: "spring", stiffness: 380, damping: 34 } as const;

export interface OffersTabProps {
  label?: string;
  href?: string;
  defaultSide?: Side;
}

export function OffersTab({
  label = OFFERS_TAB.label,
  href = OFFERS_TAB.href,
  defaultSide = "right",
}: OffersTabProps = {}) {
  const [visible, setVisible] = React.useState(true);
  const [ready, setReady] = React.useState(false);
  const [side, setSide] = React.useState<Side>(defaultSide);

  const constraintsRef = React.useRef<HTMLDivElement>(null);
  const draggedRef = React.useRef(false);
  const x = useMotionValue(0);

  const {
    ref: barRef,
    hovered,
    fill,
    onPointerEnter,
    onPointerLeave,
  } = useHoverFill<HTMLDivElement>();

  const targetX = React.useCallback(
    (s: Side) => {
      const container = constraintsRef.current;
      const bar = barRef.current;
      if (!container || !bar) return 0;
      return s === "left" ? 0 : container.clientWidth - bar.offsetWidth;
    },
    [barRef]
  );

  React.useLayoutEffect(() => {
    if (!visible) return;
    x.set(targetX(side));
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  React.useEffect(() => {
    const handleResize = () => x.set(targetX(side));
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [side, targetX, x]);

  const handleDragEnd = () => {
    const container = constraintsRef.current;
    const bar = barRef.current;
    if (!container || !bar) return;
    const center = x.get() + bar.offsetWidth / 2;
    const next: Side = center < container.clientWidth / 2 ? "left" : "right";
    setSide(next);
    animate(x, targetX(next), snapSpring);
  };

  return (
    <div
      ref={constraintsRef}
      className="pointer-events-none fixed inset-4 z-40 flex items-center sm:inset-6"
    >
      <AnimatePresence>
        {visible && (
          <motion.div
            ref={barRef}
            drag
            dragConstraints={constraintsRef}
            dragElastic={0.08}
            dragMomentum={false}
            onDragStart={() => {
              draggedRef.current = true;
            }}
            onDragEnd={handleDragEnd}
            onPointerEnter={onPointerEnter}
            onPointerLeave={onPointerLeave}
            style={{ x, visibility: ready ? "visible" : "hidden" }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ type: "spring", stiffness: 320, damping: 28, delay: 0.3 }}
            whileDrag={{ scale: 1.05, cursor: "grabbing" }}
            className="pointer-events-auto relative isolate flex cursor-grab touch-none flex-col items-center overflow-hidden rounded-2xl border border-secondary/30 bg-primary text-primary-foreground shadow-xl select-none"
          >
            <HoverFillLayer hovered={hovered} fill={fill} className="bg-secondary" />

            <Link
              href={href}
              draggable={false}
              onPointerDown={() => {
                draggedRef.current = false;
              }}
              onClick={(event) => {
                if (draggedRef.current) event.preventDefault();
              }}
              className={`flex flex-col items-center gap-3 px-3 pt-4 pb-2.5 transition-colors duration-300 ${
                hovered ? "text-secondary-foreground" : "text-primary-foreground"
              }`}
            >
              <span
                className={`flex size-7 items-center justify-center rounded-full transition-colors duration-300 ${
                  hovered ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
                }`}
              >
                <Gift className="size-4" />
              </span>
              <span className="text-sm font-bold tracking-[0.08em] [writing-mode:vertical-rl]">
                {label}
              </span>
            </Link>

            <button
              type="button"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={() => setVisible(false)}
              aria-label="Dismiss special offers"
              className={`mb-3 rounded-full p-1.5 transition-colors duration-300 cursor-pointer ${
                hovered
                  ? "text-secondary-foreground hover:bg-primary/15"
                  : "text-primary-foreground/80 hover:bg-white/10"
              }`}
            >
              <X className="size-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
