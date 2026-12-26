"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  POPULAR_SEARCHES,
  type PopularSearchItem,
} from "@/lib/data/popular-searches";
import { HoverFillLayer, useHoverFill } from "@/components/ui/hover-fill";

function SearchPill({ item }: { item: PopularSearchItem }) {
  const { ref, hovered, fill, onPointerEnter, onPointerLeave } =
    useHoverFill<HTMLAnchorElement>();

  return (
    <Link
      ref={ref}
      href={item.href}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      className={`group relative isolate inline-flex shrink-0 items-center gap-3.5 overflow-hidden rounded-full border bg-background py-2.5 pl-2.5 pr-6 shadow-xs transition-colors duration-300 ${
        hovered
          ? "border-primary text-primary-foreground dark:border-secondary dark:text-secondary-foreground"
          : "border-border text-foreground"
      }`}
    >
      <HoverFillLayer
        hovered={hovered}
        fill={fill}
        className="bg-primary dark:bg-secondary"
      />
      <span className="relative size-11 shrink-0 overflow-hidden rounded-full bg-muted">
        <Image
          src={item.image}
          alt=""
          fill
          sizes="44px"
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-110"
        />
      </span>
      <span className="whitespace-nowrap text-sm font-bold">{item.label}</span>
    </Link>
  );
}

export function PopularSearches() {
  const trackRef = React.useRef<HTMLDivElement>(null);

  const scrollBy = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 320, behavior: "smooth" });
  };

  return (
    <section
      aria-labelledby="popular-searches-title"
      className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <h2
        id="popular-searches-title"
        className="font-heading text-center text-2xl text-foreground sm:text-3xl"
      >
        Explore Popular Search
      </h2>

      <div className="relative mt-8 flex items-center">
        <button
          type="button"
          onClick={() => scrollBy(-1)}
          aria-label="Scroll left"
          className="hidden sm:inline-flex absolute -left-2 z-10 size-10 items-center justify-center rounded-full border border-border bg-background/95 text-foreground shadow-sm transition-colors hover:border-secondary hover:bg-secondary hover:text-secondary-foreground cursor-pointer"
        >
          <ChevronLeft className="size-4" />
        </button>

        <div
          ref={trackRef}
          className="flex w-full items-center gap-3.5 overflow-x-auto px-1 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-10"
        >
          {POPULAR_SEARCHES.map((item) => (
            <SearchPill key={item.label} item={item} />
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollBy(1)}
          aria-label="Scroll right"
          className="hidden sm:inline-flex absolute -right-2 z-10 size-10 items-center justify-center rounded-full border border-border bg-background/95 text-foreground shadow-sm transition-colors hover:border-secondary hover:bg-secondary hover:text-secondary-foreground cursor-pointer"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
    </section>
  );
}
