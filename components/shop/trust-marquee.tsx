"use client";

import { MotionConfig, motion } from "motion/react";

const ITEMS = [
  "Fast Delivery",
  "30 Days Free Returns",
  "Secure Payment",
  "Fast Delivery",
  "30 Days Free Returns",
  "Secure Payment",
];

export function TrustMarquee() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-label="Store highlights"
        className="w-full overflow-hidden bg-secondary py-4 text-secondary-foreground"
      >
        <motion.div
          className="flex w-max items-center"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 24, ease: "linear", repeat: Infinity }}
        >
          {[0, 1].map((group) => (
            <div
              key={group}
              aria-hidden={group === 1}
              className="flex shrink-0 items-center gap-14 pr-14 sm:gap-20 sm:pr-20"
            >
              {ITEMS.map((label, i) => (
                <span
                  key={`${group}-${i}`}
                  className="whitespace-nowrap font-sans text-sm font-bold tracking-wide sm:text-base"
                >
                  {label}
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </section>
    </MotionConfig>
  );
}
