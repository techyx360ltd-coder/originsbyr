"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { FAQ_SECTIONS } from "@/lib/data/faqs";
import { cn } from "@/lib/utils";

export function FaqView() {
  const [openId, setOpenId] = React.useState<string | null>("orders-0");

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
      <div className="max-w-3xl">
        <p className="font-heading text-2xl leading-snug text-foreground sm:text-3xl">
          Answers before you order
        </p>
        <p className="mt-4 text-base leading-relaxed text-foreground/85 sm:text-lg">
          Find quick answers about orders, delivery, returns, sizing, and wholesale. If you still need
          help, send us a message.
        </p>
      </div>

      <nav aria-label="FAQ sections" className="mt-8 flex flex-wrap gap-2 border-y border-border py-4">
        {FAQ_SECTIONS.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="rounded-full border border-border px-3 py-1.5 text-xs font-bold tracking-wide text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            {section.label}
          </a>
        ))}
      </nav>

      <div className="mt-4">
        {FAQ_SECTIONS.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-28 pt-10">
            <h2 className="font-heading text-2xl sm:text-3xl">{section.label}</h2>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {section.items.map((item, index) => {
                const itemId = `${section.id}-${index}`;
                const open = openId === itemId;
                return (
                  <li key={item.question}>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={itemId}
                      onClick={() => setOpenId(open ? null : itemId)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                    >
                      <span className="text-sm font-bold sm:text-base">{item.question}</span>
                      <ChevronDown
                        aria-hidden
                        className={cn(
                          "size-4 shrink-0 text-muted-foreground transition-transform",
                          open && "rotate-180"
                        )}
                      />
                    </button>
                    {open && (
                      <p id={itemId} className="pb-5 text-sm leading-relaxed text-foreground/80 sm:text-base">
                        {item.answer}
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      <section className="mt-12 rounded-2xl bg-primary px-6 py-8 text-primary-foreground sm:px-8">
        <h2 className="font-heading text-2xl sm:text-3xl">Still have a question?</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
          Tell us what you need and we will get back to you.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex h-12 items-center justify-center rounded-full bg-secondary px-7 text-sm font-bold text-secondary-foreground"
          >
            Contact us
          </Link>
          <Link
            href="/size-chart"
            className="inline-flex h-12 items-center justify-center rounded-full border border-primary-foreground/30 px-7 text-sm font-bold text-primary-foreground"
          >
            View size chart
          </Link>
        </div>
      </section>
    </div>
  );
}
