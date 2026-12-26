"use client";

import * as React from "react";
import { motion } from "motion/react";
import { Check, Copy } from "lucide-react";

const PROMO_CODE = "FLASH30";
const INITIAL_SECONDS =
  8 * 24 * 60 * 60 + 5 * 60 * 60 + 15 * 60 + 43; // 08d 05h 15m 43s

function formatUnit(value: number) {
  return String(value).padStart(2, "0");
}

export function PromoCountdownBanner() {
  const [remaining, setRemaining] = React.useState(INITIAL_SECONDS);
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const days = Math.floor(remaining / (24 * 60 * 60));
  const hours = Math.floor((remaining % (24 * 60 * 60)) / (60 * 60));
  const minutes = Math.floor((remaining % (60 * 60)) / 60);
  const seconds = remaining % 60;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROMO_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API is unavailable
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      aria-label="Limited time promotion"
      className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col items-center justify-between gap-5 rounded-xl bg-secondary px-6 py-6 text-secondary-foreground sm:px-10 sm:py-7 lg:flex-row lg:gap-8">
        {/* Left Label */}
        <p className="font-heading text-sm sm:text-base font-bold tracking-[0.14em] uppercase shrink-0">
          The Last Chance
        </p>

        {/* Live Countdown */}
        <div
          aria-live="off"
          aria-label={`${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds remaining`}
          className="flex items-center gap-2 sm:gap-3 font-sans text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight tabular-nums"
        >
          <span>{formatUnit(days)}</span>
          <span className="opacity-65">:</span>
          <span>{formatUnit(hours)}</span>
          <span className="opacity-65">:</span>
          <span>{formatUnit(minutes)}</span>
          <span className="opacity-65">:</span>
          <span>{formatUnit(seconds)}</span>
        </div>

        {/* Promo Copy */}
        <p className="max-w-[230px] text-center lg:text-left font-sans text-sm leading-snug font-medium text-secondary-foreground/90">
          Save on trendy clothing, best sellers + more
        </p>

        {/* Copy Code Pill Button */}
        <motion.button
          type="button"
          onClick={handleCopy}
          whileTap={{ scale: 0.96 }}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 font-sans text-xs sm:text-sm font-bold tracking-wide text-primary-foreground shadow-sm transition-opacity hover:opacity-90 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="size-4 text-secondary" />
              <span>Copied: {PROMO_CODE}</span>
            </>
          ) : (
            <>
              <Copy className="size-3.5 opacity-80" />
              <span>Copy Code: {PROMO_CODE}</span>
            </>
          )}
        </motion.button>
      </div>
    </section>
  );
}
