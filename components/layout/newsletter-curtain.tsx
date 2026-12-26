"use client";

import * as React from "react";
import { MotionConfig, motion, useScroll, useTransform } from "motion/react";

export function NewsletterCurtain({
  reveal,
  children,
}: {
  reveal: React.ReactNode;
  children: React.ReactNode;
}) {
  const curtainRef = React.useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: curtainRef,
    offset: ["end end", "end start"],
  });

  const dimOpacity = useTransform(scrollYProgress, [0, 0.7], [0.35, 0]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex flex-1 flex-col">
        {/* Upper Curtain — page content lifts up off the newsletter */}
        <div
          ref={curtainRef}
          className="relative z-10 flex flex-1 flex-col rounded-b-3xl bg-background shadow-[0_16px_48px_rgba(33,16,8,0.18)] dark:shadow-[0_16px_48px_rgba(0,0,0,0.5)]"
        >
          {children}
        </div>

        {/* Stationed Reveal Layer — Newsletter uncovered from underneath */}
        <div className="sticky bottom-0 z-0 -mt-6 overflow-hidden pt-6">
          {reveal}
          <motion.div
            aria-hidden
            style={{ opacity: dimOpacity }}
            className="pointer-events-none absolute inset-0 bg-black"
          />
        </div>
      </div>
    </MotionConfig>
  );
}
