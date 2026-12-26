"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ChevronDown, ChevronUp, SlidersHorizontal, X } from "lucide-react";
import type { GiftCard } from "@/lib/data/gift-cards";
import { GiftCardCard } from "@/components/product/gift-card-card";
import { CURRENCIES, useCurrencyStore } from "@/store/currency-store";

type SortOption = "featured" | "price-asc" | "price-desc";

const MAX_PRICE_BY_CURRENCY = {
  NGN: 500000,
  USD: 500,
  GBP: 400,
  EUR: 450,
  CAD: 650,
} as const;

const SORT_OPTIONS: { id: SortOption; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
];

const formatWithCommas = (value: number) =>
  new Intl.NumberFormat("en-NG", { maximumFractionDigits: 0 }).format(value);

const parseDigits = (raw: string) => {
  const digits = raw.replace(/[^0-9]/g, "");
  return digits === "" ? 0 : Number(digits);
};

export function GiftCardsCatalog({ giftCards }: { giftCards: GiftCard[] }) {
  const currency = useCurrencyStore((s) => s.currency);
  const [mounted, setMounted] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [inStockOnly, setInStockOnly] = React.useState(false);
  const [priceOpen, setPriceOpen] = React.useState(true);
  const [sortBy, setSortBy] = React.useState<SortOption>("featured");

  const activeCode = mounted ? currency : "NGN";
  const currencySymbol =
    CURRENCIES.find((c) => c.code === activeCode)?.symbol ?? "₦";
  const maxLimit = MAX_PRICE_BY_CURRENCY[activeCode];

  const [minPrice, setMinPrice] = React.useState(0);
  const [maxPrice, setMaxPrice] = React.useState<number>(maxLimit);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  // Keep slider bounds in sync when the user switches currency
  React.useEffect(() => {
    setMinPrice(0);
    setMaxPrice(MAX_PRICE_BY_CURRENCY[activeCode]);
  }, [activeCode]);

  React.useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  const resetFilters = () => {
    setInStockOnly(false);
    setMinPrice(0);
    setMaxPrice(maxLimit);
  };

  const priceActive = minPrice > 0 || maxPrice < maxLimit;
  const activeFilterCount = (inStockOnly ? 1 : 0) + (priceActive ? 1 : 0);

  const filtered = React.useMemo(() => {
    const list = giftCards.filter((card) => {
      const amount = card.startingPrice[activeCode];
      if (amount < minPrice || amount > maxPrice) return false;
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort(
        (a, b) => a.startingPrice[activeCode] - b.startingPrice[activeCode]
      );
    }
    if (sortBy === "price-desc") {
      return [...list].sort(
        (a, b) => b.startingPrice[activeCode] - a.startingPrice[activeCode]
      );
    }
    return list;
  }, [giftCards, activeCode, minPrice, maxPrice, sortBy]);

  const minPercent = (minPrice / maxLimit) * 100;
  const maxPercent = (maxPrice / maxLimit) * 100;
  const step = activeCode === "NGN" ? 5000 : 10;

  return (
    <MotionConfig reducedMotion="user">
      {/* Toolbar */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={drawerOpen}
            aria-controls="gift-cards-filter-drawer"
            className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-secondary hover:text-secondary cursor-pointer"
          >
            <SlidersHorizontal className="size-4" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="flex size-5 items-center justify-center rounded-full bg-secondary text-xs font-bold text-secondary-foreground">
                {activeFilterCount}
              </span>
            )}
          </button>

          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-sm font-medium text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground cursor-pointer"
            >
              Clear all
            </button>
          )}
        </div>

        <div className="flex items-center gap-4">
          <p className="text-sm text-muted-foreground">
            {filtered.length} {filtered.length === 1 ? "item" : "items"}
          </p>

          <label htmlFor="gift-cards-sort" className="sr-only">
            Sort gift cards
          </label>
          <select
            id="gift-cards-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="rounded-full border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground outline-none focus:border-secondary cursor-pointer"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {filtered.map((giftCard) => (
            <li key={giftCard.id}>
              <GiftCardCard giftCard={giftCard} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card px-6 py-16 text-center">
          <p className="font-heading text-2xl text-foreground">
            No gift cards match your filters
          </p>
          <p className="mt-2 text-base text-muted-foreground">
            Try clearing or adjusting your filter selection.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 rounded-full bg-primary px-7 py-3 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Side Filter Drawer */}
      {mounted &&
        createPortal(
          <MotionConfig reducedMotion="user">
            <AnimatePresence>
              {drawerOpen && (
                <motion.div
                  key="gift-cards-filter-drawer"
                  id="gift-cards-filter-drawer"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Filter gift cards"
                  className="fixed inset-0 z-[100]"
                >
                  <motion.div
                    aria-hidden
                    onClick={() => setDrawerOpen(false)}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="absolute inset-0 bg-black/50 backdrop-blur-xs"
                  />

                  <motion.aside
                    initial={{ x: "-100%" }}
                    animate={{ x: 0 }}
                    exit={{ x: "-100%" }}
                    transition={{ type: "spring", stiffness: 320, damping: 36 }}
                    className="absolute inset-y-0 left-0 flex w-[90%] max-w-md flex-col overflow-hidden rounded-r-3xl border-r border-border bg-background text-foreground shadow-2xl"
                  >
                    {/* Drawer Header */}
                    <div className="flex items-center justify-between border-b border-border px-6 py-5">
                      <h2 className="font-heading text-2xl tracking-[0.06em] uppercase text-foreground">
                        Filters
                      </h2>
                      <button
                        type="button"
                        onClick={() => setDrawerOpen(false)}
                        aria-label="Close filters"
                        className="inline-flex size-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
                      >
                        <X className="size-5" />
                      </button>
                    </div>

                    {/* Drawer Body */}
                    <div className="flex-1 overflow-y-auto px-6 py-2">
                      {/* In stock only */}
                      <div className="flex items-center justify-between border-b border-border py-5">
                        <span className="text-base font-medium text-foreground">
                          In stock only
                        </span>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={inStockOnly}
                          aria-label="In stock only"
                          onClick={() => setInStockOnly((prev) => !prev)}
                          className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors duration-200 cursor-pointer ${
                            inStockOnly ? "bg-secondary" : "bg-muted-foreground/25"
                          }`}
                        >
                          <span
                            className={`inline-block size-5 rounded-full bg-background shadow-sm transition-transform duration-200 ${
                              inStockOnly ? "translate-x-6" : "translate-x-1"
                            }`}
                          />
                        </button>
                      </div>

                      {/* Price Accordion */}
                      <div className="border-b border-border py-5">
                        <button
                          type="button"
                          onClick={() => setPriceOpen((prev) => !prev)}
                          aria-expanded={priceOpen}
                          className="flex w-full items-center justify-between text-base font-medium text-foreground cursor-pointer"
                        >
                          <span>Price</span>
                          <ChevronUp
                            className={`size-5 text-foreground/80 transition-transform duration-200 ${
                              priceOpen ? "rotate-0" : "rotate-180"
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {priceOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <div className="pt-6 pb-2">
                                {/* Dual Range Slider */}
                                <div className="relative flex h-6 items-center">
                                  <div className="h-[3px] w-full rounded-full bg-border" />
                                  <div
                                    style={{
                                      left: `${minPercent}%`,
                                      width: `${Math.max(0, maxPercent - minPercent)}%`,
                                    }}
                                    className="absolute h-[3px] rounded-full bg-foreground"
                                  />
                                  <input
                                    type="range"
                                    aria-label="Minimum price"
                                    min={0}
                                    max={maxLimit}
                                    step={step}
                                    value={minPrice}
                                    onChange={(e) => {
                                      const val = Math.min(
                                        Number(e.target.value),
                                        maxPrice
                                      );
                                      setMinPrice(val);
                                    }}
                                    className="pointer-events-none absolute inset-0 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-foreground [&::-webkit-slider-thumb]:bg-background [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-foreground [&::-moz-range-thumb]:bg-background [&::-moz-range-thumb]:cursor-pointer"
                                  />
                                  <input
                                    type="range"
                                    aria-label="Maximum price"
                                    min={0}
                                    max={maxLimit}
                                    step={step}
                                    value={maxPrice}
                                    onChange={(e) => {
                                      const val = Math.max(
                                        Number(e.target.value),
                                        minPrice
                                      );
                                      setMaxPrice(val);
                                    }}
                                    className="pointer-events-none absolute inset-0 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-foreground [&::-webkit-slider-thumb]:bg-background [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-foreground [&::-moz-range-thumb]:bg-background [&::-moz-range-thumb]:cursor-pointer"
                                  />
                                </div>

                                {/* Min / Max Pill Inputs */}
                                <div className="mt-6 flex items-center gap-3">
                                  <label className="flex flex-1 items-center justify-between rounded-full bg-muted px-4 py-3 text-base">
                                    <span className="font-medium text-muted-foreground">
                                      {currencySymbol}
                                    </span>
                                    <input
                                      type="text"
                                      inputMode="numeric"
                                      aria-label="Minimum price input"
                                      value={formatWithCommas(minPrice)}
                                      onChange={(e) => {
                                        const val = parseDigits(e.target.value);
                                        setMinPrice(
                                          Math.max(0, Math.min(val, maxPrice))
                                        );
                                      }}
                                      className="w-full bg-transparent text-right text-base font-medium text-foreground outline-none tabular-nums"
                                    />
                                  </label>

                                  <span className="text-sm font-medium text-muted-foreground">
                                    to
                                  </span>

                                  <label className="flex flex-1 items-center justify-between rounded-full bg-muted px-4 py-3 text-base">
                                    <span className="font-medium text-muted-foreground">
                                      {currencySymbol}
                                    </span>
                                    <input
                                      type="text"
                                      inputMode="numeric"
                                      aria-label="Maximum price input"
                                      value={formatWithCommas(maxPrice)}
                                      onChange={(e) => {
                                        const val = parseDigits(e.target.value);
                                        setMaxPrice(
                                          Math.min(
                                            maxLimit,
                                            Math.max(val, minPrice)
                                          )
                                        );
                                      }}
                                      className="w-full bg-transparent text-right text-base font-medium text-foreground outline-none tabular-nums"
                                    />
                                  </label>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Sort By */}
                      <div className="border-b border-border py-5">
                        <label
                          htmlFor="gift-cards-sort-drawer"
                          className="block text-base font-medium text-foreground"
                        >
                          Sort by
                        </label>
                        <div className="relative mt-3">
                          <select
                            id="gift-cards-sort-drawer"
                            value={sortBy}
                            onChange={(e) =>
                              setSortBy(e.target.value as SortOption)
                            }
                            className="w-full appearance-none rounded-full bg-muted px-5 py-3.5 pr-11 text-base font-medium text-foreground outline-none ring-1 ring-transparent transition-shadow focus:ring-secondary cursor-pointer"
                          >
                            {SORT_OPTIONS.map((option) => (
                              <option key={option.id} value={option.id}>
                                {option.label}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            aria-hidden
                            className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-foreground/75"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Drawer Footer */}
                    <div className="flex items-center gap-3 border-t border-border px-6 py-5">
                      <button
                        type="button"
                        onClick={resetFilters}
                        className="flex-1 rounded-full border border-border px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-foreground cursor-pointer"
                      >
                        Reset
                      </button>
                      <button
                        type="button"
                        onClick={() => setDrawerOpen(false)}
                        className="flex-1 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 cursor-pointer"
                      >
                        View ({filtered.length})
                      </button>
                    </div>
                  </motion.aside>
                </motion.div>
              )}
            </AnimatePresence>
          </MotionConfig>,
          document.body
        )}
    </MotionConfig>
  );
}
