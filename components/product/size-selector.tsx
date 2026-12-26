"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

export const SizeSelector = React.forwardRef<
  HTMLDivElement,
  {
    sizes: string[] | undefined;
    value: string | null;
    onChange: (size: string) => void;
    error: boolean;
    action?: React.ReactNode;
  }
>(function SizeSelector({ sizes, value, onChange, error, action }, ref) {
  if (!sizes?.length) {
    return (
      <p className="text-sm font-bold">
        Size: <span className="font-normal text-muted-foreground">One size</span>
      </p>
    );
  }

  return (
    <div ref={ref}>
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-bold">
          Size:{" "}
          <span className="font-normal text-muted-foreground">{value ?? "Select a size"}</span>
        </p>
        {action}
      </div>
      <div role="radiogroup" aria-label="Size" className="mt-3 flex flex-wrap gap-2">
        {sizes.map((option) => {
          const selected = option === value;
          return (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(option)}
              className={cn(
                "h-11 min-w-12 rounded-lg border px-4 text-sm transition-all duration-200 cursor-pointer",
                selected
                  ? "border-primary bg-primary font-bold text-primary-foreground"
                  : "border-border hover:border-foreground/60",
                error && !selected && "border-[#b4432a]/60"
              )}
            >
              {option}
            </button>
          );
        })}
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            role="alert"
            className="mt-2 text-xs font-semibold text-[#b4432a]"
          >
            Please select a size to continue.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
});
