"use client";

import * as React from "react";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const SIZES = {
  md: { root: "h-12", button: "w-11", input: "w-10 text-sm", icon: "size-4" },
  sm: { root: "h-9", button: "w-8", input: "w-8 text-xs", icon: "size-3.5" },
} as const;

export function QuantityStepper({
  value,
  max,
  onChange,
  size = "md",
  label = "Quantity",
  className,
}: {
  value: number;
  max: number;
  onChange: (value: number) => void;
  size?: keyof typeof SIZES;
  label?: string;
  className?: string;
}) {
  const [draft, setDraft] = React.useState(String(value));
  const [syncedValue, setSyncedValue] = React.useState(value);
  const styles = SIZES[size];
  const upper = Math.max(1, max);

  if (value !== syncedValue) {
    setSyncedValue(value);
    setDraft(String(value));
  }

  const clamp = (next: number) => Math.max(1, Math.min(upper, next));

  const commit = (next: number) => {
    const clamped = clamp(next);
    setDraft(String(clamped));
    if (clamped !== value) onChange(clamped);
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const raw = event.target.value.replace(/\D/g, "").slice(0, 3);
    setDraft(raw);
    if (raw === "") return;
    const clamped = clamp(parseInt(raw, 10));
    if (clamped !== value) onChange(clamped);
  };

  const handleBlur = () => {
    const parsed = parseInt(draft, 10);
    commit(Number.isNaN(parsed) ? value : parsed);
  };

  const buttonClass = cn(
    "flex h-full items-center justify-center text-foreground transition-colors hover:text-secondary disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:text-foreground cursor-pointer",
    styles.button
  );

  return (
    <div
      className={cn(
        "flex shrink-0 items-center rounded-full border border-border",
        styles.root,
        className
      )}
    >
      <button
        type="button"
        onClick={() => commit(value - 1)}
        disabled={value <= 1}
        aria-label={`Decrease ${label.toLowerCase()}`}
        className={cn(buttonClass, "rounded-l-full")}
      >
        <Minus className={styles.icon} />
      </button>
      <input
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        aria-label={label}
        value={draft}
        onChange={handleChange}
        onBlur={handleBlur}
        onKeyDown={(event) => {
          if (event.key === "Enter") event.currentTarget.blur();
        }}
        onFocus={(event) => event.currentTarget.select()}
        className={cn(
          "h-full bg-transparent text-center font-bold tabular-nums text-foreground outline-none",
          styles.input
        )}
      />
      <button
        type="button"
        onClick={() => commit(value + 1)}
        disabled={value >= upper}
        aria-label={`Increase ${label.toLowerCase()}`}
        className={cn(buttonClass, "rounded-r-full")}
      >
        <Plus className={styles.icon} />
      </button>
    </div>
  );
}
