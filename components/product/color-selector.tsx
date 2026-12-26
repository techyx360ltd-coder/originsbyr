"use client";

import { AnimatePresence, motion } from "motion/react";
import type { ProductColor } from "@/lib/data/products";
import { cn } from "@/lib/utils";

export function ColorSelector({
  colors,
  value,
  onChange,
  error,
}: {
  colors: ProductColor[] | undefined;
  value: string | null;
  onChange: (color: string) => void;
  error: boolean;
}) {
  if (!colors?.length) return null;

  return (
    <div>
      <p className="text-sm font-bold">
        Colour:{" "}
        <span className="font-normal text-muted-foreground">{value ?? "Select a colour"}</span>
      </p>
      <div role="radiogroup" aria-label="Colour" className="mt-3 flex flex-wrap gap-2">
        {colors.map((color) => {
          const selected = color.name === value;
          return (
            <button
              key={color.name}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={color.name}
              title={color.name}
              onClick={() => onChange(color.name)}
              className={cn(
                "flex size-11 items-center justify-center rounded-full border transition-all duration-200 cursor-pointer",
                selected ? "border-primary ring-2 ring-secondary ring-offset-2 ring-offset-background" : "border-border hover:border-foreground/60",
                error && !selected && "border-[#b4432a]/60"
              )}
            >
              <span
                aria-hidden
                className="size-7 rounded-full border border-black/10"
                style={{ backgroundColor: color.hex }}
              />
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
            Please select a colour to continue.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
