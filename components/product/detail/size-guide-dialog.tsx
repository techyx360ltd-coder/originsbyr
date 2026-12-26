"use client";

import * as React from "react";
import Link from "next/link";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { APPAREL_SIZE_GUIDE } from "@/lib/data/product-content";
import { useMounted } from "@/lib/use-mounted";
import { cn } from "@/lib/utils";

type Unit = "cm" | "in";

const formatRange = ([min, max]: [number, number], unit: Unit) =>
  unit === "cm"
    ? `${min}–${max}`
    : `${(min / 2.54).toFixed(1)}–${(max / 2.54).toFixed(1)}`;

const MEASURING_TIPS = [
  { label: "Chest", text: "Measure around the fullest part of your chest, keeping the tape level under your arms." },
  { label: "Waist", text: "Measure around your natural waistline, just above the belly button." },
  { label: "Hip", text: "Stand with feet together and measure around the fullest part of your hips." },
];

export function SizeGuideDialog({
  open,
  onClose,
  selectedSize,
}: {
  open: boolean;
  onClose: () => void;
  selectedSize: string | null;
}) {
  const mounted = useMounted();
  const [unit, setUnit] = React.useState<Unit>("cm");
  const closeRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="size-guide"
          className="fixed inset-0 z-[115] flex items-end justify-center sm:items-center sm:p-6"
        >
          <motion.div
            aria-hidden
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/55 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="size-guide-title"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl bg-background text-foreground shadow-2xl sm:rounded-2xl"
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4 sm:px-8">
              <h2 id="size-guide-title" className="font-heading text-xl">
                Size Guide
              </h2>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close size guide"
                className="flex size-10 items-center justify-center rounded-full border border-border transition-colors hover:bg-primary hover:text-primary-foreground cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="overflow-y-auto px-5 py-6 sm:px-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-muted-foreground">
                  Body measurements. Our pieces include room for ease.
                </p>
                <div role="radiogroup" aria-label="Unit" className="flex rounded-full border border-border p-1">
                  {(["cm", "in"] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      role="radio"
                      aria-checked={unit === option}
                      onClick={() => setUnit(option)}
                      className={cn(
                        "rounded-full px-4 py-1.5 text-xs font-bold uppercase transition-colors cursor-pointer",
                        unit === option
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 overflow-x-auto rounded-xl border border-border">
                <table className="w-full min-w-[420px] text-left text-sm">
                  <thead className="bg-muted text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    <tr>
                      <th scope="col" className="px-4 py-3">Size</th>
                      <th scope="col" className="px-4 py-3">Chest</th>
                      <th scope="col" className="px-4 py-3">Waist</th>
                      <th scope="col" className="px-4 py-3">Hip</th>
                    </tr>
                  </thead>
                  <tbody>
                    {APPAREL_SIZE_GUIDE.map((row) => (
                      <tr
                        key={row.size}
                        className={cn(
                          "border-t border-border",
                          row.size === selectedSize && "bg-secondary/15 font-bold"
                        )}
                      >
                        <th scope="row" className="px-4 py-3 font-bold">{row.size}</th>
                        <td className="px-4 py-3 tabular-nums">{formatRange(row.chest, unit)}</td>
                        <td className="px-4 py-3 tabular-nums">{formatRange(row.waist, unit)}</td>
                        <td className="px-4 py-3 tabular-nums">{formatRange(row.hip, unit)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h3 className="mt-7 text-sm font-bold">How to measure</h3>
              <ul className="mt-3 space-y-3">
                {MEASURING_TIPS.map((tip) => (
                  <li key={tip.label} className="text-sm text-muted-foreground">
                    <span className="font-bold text-foreground">{tip.label}: </span>
                    {tip.text}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs text-muted-foreground">
                Between sizes? Choose the larger size for a relaxed fit, or contact us for tailoring advice.
              </p>
              <Link
                href="/size-chart"
                onClick={onClose}
                className="mt-4 inline-flex text-sm font-bold text-foreground underline underline-offset-4 hover:text-secondary"
              >
                View the full size chart
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
