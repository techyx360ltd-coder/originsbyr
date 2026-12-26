"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { ChevronRight } from "lucide-react";
import type { MegaMenuCategory, MegaMenuItem } from "@/lib/data/navigation";

const tileGrid: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.035 } },
};

const tile: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 380, damping: 30 },
  },
};

const placeholderPattern: React.CSSProperties = {
  backgroundImage: [
    "repeating-linear-gradient(45deg, rgba(220,169,95,0.16) 0 2px, transparent 2px 14px)",
    "repeating-linear-gradient(-45deg, rgba(220,169,95,0.10) 0 2px, transparent 2px 14px)",
    "linear-gradient(135deg, #3a1d0f 0%, #211008 60%, #140a05 100%)",
  ].join(", "),
};

function MenuTile({ item, onNavigate }: { item: MegaMenuItem; onNavigate: () => void }) {
  return (
    <motion.li variants={tile}>
      <Link href={item.href} onClick={onNavigate} className="group block">
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-muted">
          {item.image ? (
            <Image
              src={item.image}
              alt={item.label}
              fill
              sizes="(min-width: 1280px) 240px, 20vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <div
              aria-hidden
              style={placeholderPattern}
              className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"
            />
          )}
          <div className="pointer-events-none absolute inset-0 bg-primary/0 transition-colors duration-300 group-hover:bg-primary/10" />
        </div>
        <p className="mt-2.5 text-sm font-medium text-foreground transition-colors group-hover:text-secondary">
          {item.label}
        </p>
      </Link>
    </motion.li>
  );
}

export function MegaMenu({
  id = "collections-mega-menu",
  categories,
  onMouseEnter,
  onMouseLeave,
  onNavigate,
}: {
  id?: string;
  categories: MegaMenuCategory[];
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onNavigate: () => void;
}) {
  const [activeSlug, setActiveSlug] = React.useState(categories[0]?.slug);
  const active = categories.find((c) => c.slug === activeSlug) ?? categories[0];

  if (!active) return null;

  return (
    <>
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="pointer-events-none fixed inset-0 -z-10 hidden lg:block bg-black/35"
      />
      <motion.div
        id={id}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        initial={{ opacity: 0, y: -10, clipPath: "inset(0 0 100% 0)" }}
        animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
        exit={{ opacity: 0, y: -6, clipPath: "inset(0 0 100% 0)" }}
        transition={{ type: "spring", stiffness: 320, damping: 34 }}
        className="absolute inset-x-0 top-full hidden lg:block max-h-[calc(100vh-7.5rem)] overflow-y-auto border-t border-secondary/25 bg-background text-foreground shadow-2xl"
      >
        <div className="mx-auto flex max-w-7xl px-8">
          <ul className="w-64 shrink-0 space-y-1 border-r border-border py-8 pr-6">
            {categories.map((category) => {
              const isActive = category.slug === active.slug;
              return (
                <li key={category.slug}>
                  <Link
                    href={category.href}
                    onClick={onNavigate}
                    onMouseEnter={() => setActiveSlug(category.slug)}
                    onFocus={() => setActiveSlug(category.slug)}
                    className={`relative isolate flex items-center justify-between rounded-md px-4 py-3 font-heading text-sm font-bold tracking-[0.14em] uppercase transition-colors ${
                      isActive ? "text-foreground" : "text-foreground/70 hover:text-foreground"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="mega-menu-highlight"
                        transition={{ type: "spring", stiffness: 450, damping: 36 }}
                        className="absolute inset-0 -z-10 rounded-md bg-muted"
                      />
                    )}
                    <span className="relative">{category.label}</span>
                    <ChevronRight
                      className={`relative size-4 transition-all duration-300 ${
                        isActive ? "translate-x-0.5 text-secondary" : "text-foreground/50"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="relative isolate flex-1 py-8 pl-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.ul
                key={active.slug}
                variants={tileGrid}
                initial="hidden"
                animate="show"
                exit={{ opacity: 0, transition: { duration: 0.12 } }}
                className="grid grid-cols-4 gap-x-5 gap-y-6"
              >
                {active.items.map((item) => (
                  <MenuTile key={`${item.label}-${item.href}`} item={item} onNavigate={onNavigate} />
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </>
  );
}
