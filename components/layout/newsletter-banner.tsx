"use client";

import * as React from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { HoverFillLayer, useHoverFill } from "@/components/ui/hover-fill";
import { validateEmail } from "@/lib/validation/contact";

export function NewsletterBanner() {
  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [submitted, setSubmitted] = React.useState(false);

  const {
    ref: buttonRef,
    hovered,
    fill,
    onPointerEnter,
    onPointerLeave,
  } = useHoverFill<HTMLButtonElement>();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = validateEmail(email);
    if (message) {
      setError(message);
      setSubmitted(false);
      return;
    }
    setError(null);
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section
      aria-label="Newsletter signup"
      className="bg-primary text-primary-foreground"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-8 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:gap-12 lg:px-8 lg:py-16">
        {/* Left Headline */}
        <h2 className="font-heading text-2xl leading-tight sm:text-3xl lg:text-4xl">
          Sign up for promotion,
          <br />
          offers &amp;{" "}
          <span className="relative inline-block px-2 text-secondary">
            save 15%
            <svg
              viewBox="0 0 210 72"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-2 -inset-y-2 h-[calc(100%+16px)] w-[calc(100%+16px)] text-secondary"
            >
              <path
                d="M172 13C126 3 34 6 13 30C-4 49 32 67 104 66C168 65 204 49 198 29C193 13 154 9 112 12"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h2>

        {/* Right Form */}
        <div className="w-full max-w-xl">
          <form
            noValidate
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              autoComplete="email"
              inputMode="email"
              value={email}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "newsletter-email-error" : undefined}
              onChange={(event) => {
                setEmail(event.target.value);
                if (error) setError(validateEmail(event.target.value));
                if (submitted) setSubmitted(false);
              }}
              onBlur={() => {
                if (email.trim()) setError(validateEmail(email));
              }}
              placeholder="Enter your email"
              className={`h-12 w-full sm:flex-1 rounded-full bg-[#faf7f2] px-6 py-3 text-sm text-primary placeholder:text-primary/50 outline-none ring-secondary/40 focus:ring-2 ${
                error ? "ring-2 ring-[#f0b4a8]" : ""
              }`}
            />
            <button
              ref={buttonRef}
              type="submit"
              onPointerEnter={onPointerEnter}
              onPointerLeave={onPointerLeave}
              className={`relative isolate inline-flex h-12 shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full bg-secondary px-8 text-sm font-bold transition-colors duration-300 cursor-pointer ${
                hovered ? "text-primary" : "text-secondary-foreground"
              }`}
            >
              <HoverFillLayer
                hovered={hovered}
                fill={fill}
                className="bg-[#faf7f2]"
              />
              {submitted ? (
                <>
                  <Check className="size-4" />
                  <span>Subscribed</span>
                </>
              ) : (
                <span>Sign Up</span>
              )}
            </button>
          </form>
          {error && (
            <p id="newsletter-email-error" role="alert" className="mt-2 text-sm text-[#f0b4a8]">
              {error}
            </p>
          )}

          <p className="mt-3 text-xs text-primary-foreground/80">
            By subscribing you agree to the{" "}
            <Link
              href="/terms"
              className="underline underline-offset-4 hover:text-secondary transition-colors"
            >
              Terms of Use
            </Link>{" "}
            &amp;{" "}
            <Link
              href="/privacy"
              className="underline underline-offset-4 hover:text-secondary transition-colors"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
