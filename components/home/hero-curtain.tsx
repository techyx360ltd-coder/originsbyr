"use client";

import * as React from "react";
import { MotionConfig, motion, useScroll, useTransform } from "motion/react";

export function HeroCurtain({
  hero,
  children,
}: {
  hero: React.ReactNode;
  children: React.ReactNode;
}) {
  const heroWrapRef = React.useRef<HTMLDivElement>(null);
  const sheetRef = React.useRef<HTMLDivElement>(null);
  const [stickyTop, setStickyTop] = React.useState<number | null>(null);

  React.useEffect(() => {
    const updateStickyTop = () => {
      const heroEl = heroWrapRef.current;
      if (!heroEl) return;
      const headerHeight = window.innerWidth >= 640 ? 80 : 64;
      const heroHeight = heroEl.getBoundingClientRect().height;
      const viewportHeight =
        window.visualViewport?.height ?? window.innerHeight;
      // Pin at headerHeight if hero fits in viewport; otherwise let the user
      // scroll all the way to the bottom of the hero before pinning.
      setStickyTop(Math.min(headerHeight, Math.floor(viewportHeight - heroHeight)));
    };

    updateStickyTop();
    const rafId = requestAnimationFrame(updateStickyTop);

    const observer = new ResizeObserver(updateStickyTop);
    if (heroWrapRef.current) observer.observe(heroWrapRef.current);
    window.addEventListener("resize", updateStickyTop);
    window.visualViewport?.addEventListener("resize", updateStickyTop);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", updateStickyTop);
      window.visualViewport?.removeEventListener("resize", updateStickyTop);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sheetRef,
    offset: ["start end", "start start"],
  });

  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const dimOpacity = useTransform(scrollYProgress, [0, 1], [0, 0.35]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative">
        {/* Stationed Hero Layer */}
        <div
          ref={heroWrapRef}
          style={stickyTop !== null ? { top: stickyTop } : undefined}
          className={`${stickyTop !== null ? "sticky" : "relative"} z-0 overflow-hidden bg-primary`}
        >
          <motion.div
            style={{ scale: heroScale }}
            className="origin-bottom will-change-transform"
          >
            {hero}
          </motion.div>
          <motion.div
            aria-hidden
            style={{ opacity: dimOpacity }}
            className="pointer-events-none absolute inset-0 bg-black"
          />
        </div>

        {/* Rising Sheet — starts from "The Last Chance" downward */}
        <div
          ref={sheetRef}
          className="relative z-10 rounded-t-3xl bg-background pt-4 shadow-[0_-16px_48px_rgba(33,16,8,0.18)] dark:shadow-[0_-16px_48px_rgba(0,0,0,0.5)]"
        >
          {children}
        </div>
      </div>
    </MotionConfig>
  );
}
