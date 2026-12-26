"use client";

import * as React from "react";
import { Check, ChevronDown } from "lucide-react";
import {
  PHONE_COUNTRIES,
  getPhoneCountry,
  parsePhoneInput,
} from "@/lib/data/phone-countries";
import { cn } from "@/lib/utils";

export function PhoneField({
  id = "checkout-phone",
  label = "Phone",
  className,
  countryCode,
  value,
  error,
  onCountryChange,
  onValueChange,
  onBlur,
}: {
  id?: string;
  label?: string;
  className?: string;
  countryCode: string;
  value: string;
  error?: string;
  onCountryChange: (code: string) => void;
  onValueChange: (value: string, nextCountryCode: string) => void;
  onBlur: () => void;
}) {
  const country = getPhoneCountry(countryCode);
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const selectedRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  React.useEffect(() => {
    if (!open) return;
    selectedRef.current?.scrollIntoView({ block: "nearest" });
  }, [open]);

  const chooseCountry = (code: string) => {
    onCountryChange(code);
    setOpen(false);
    document.getElementById(id)?.focus();
  };

  return (
    <div className={className ?? "sm:col-span-2"}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <div ref={rootRef} className="relative">
        <div
          className={cn(
            "flex h-12 w-full rounded-xl border bg-card transition-colors focus-within:border-secondary",
            error ? "border-[#b4432a] focus-within:border-[#b4432a]" : "border-border"
          )}
        >
          <button
            type="button"
            id={`${id}-code`}
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-controls={`${id}-code-list`}
            aria-label={`Country code, ${country.name} +${country.dialCode}`}
            onClick={() => setOpen((current) => !current)}
            className="flex h-full shrink-0 items-center gap-1 rounded-l-xl border-r border-border px-3 text-sm font-medium text-foreground outline-none"
          >
            <span>+{country.dialCode}</span>
            <ChevronDown
              className={cn("size-4 text-muted-foreground transition-transform", open && "rotate-180")}
            />
          </button>
          <input
            id={id}
            type="tel"
            autoComplete="tel-national"
            inputMode="tel"
            value={value}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : undefined}
            placeholder={country.placeholder}
            onChange={(event) => {
              const parsed = parsePhoneInput(event.target.value, countryCode);
              if (parsed.countryCode !== countryCode) onCountryChange(parsed.countryCode);
              onValueChange(parsed.national, parsed.countryCode);
            }}
            onBlur={(event) => {
              const next = event.relatedTarget as Node | null;
              if (next && rootRef.current?.contains(next)) return;
              onBlur();
            }}
            className="h-full min-w-0 flex-1 rounded-r-xl bg-transparent px-4 text-sm text-foreground outline-none placeholder:text-muted-foreground"
          />
        </div>

        {open && (
          <div
            id={`${id}-code-list`}
            role="listbox"
            aria-label="Country code"
            className="absolute top-[calc(100%+6px)] left-0 z-30 max-h-64 w-full overflow-auto rounded-xl border border-border bg-card py-1 shadow-lg"
          >
            {PHONE_COUNTRIES.map((item) => {
              const selected = item.code === country.code;
              return (
                <button
                  key={item.code}
                  ref={selected ? selectedRef : undefined}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => chooseCountry(item.code)}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 px-3 py-2 text-left text-sm transition-colors",
                    selected
                      ? "bg-accent font-medium text-foreground"
                      : "text-foreground/85 hover:bg-muted"
                  )}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    {selected ? <Check className="size-3.5 shrink-0 text-secondary" /> : <span className="size-3.5 shrink-0" />}
                    <span className="truncate">{item.name}</span>
                  </span>
                  <span className="shrink-0 text-muted-foreground">+{item.dialCode}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs font-medium text-[#b4432a]">
          {error}
        </p>
      )}
    </div>
  );
}
