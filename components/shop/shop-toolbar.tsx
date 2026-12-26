"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import {
  ChevronDown,
  ChevronUp,
  Filter,
  LayoutGrid,
  List,
  X,
} from "lucide-react";
import { CURRENCIES, useCurrencyStore } from "@/store/currency-store";
import { HoverFillLayer, useHoverFill } from "@/components/ui/hover-fill";

export type ShopSortOption =
  | "best-selling"
  | "featured"
  | "price-asc"
  | "price-desc"
  | "newest";

export type ShopViewMode = "grid" | "list";

const SORT_OPTIONS: { id: ShopSortOption; label: string }[] = [
  { id: "best-selling", label: "Best selling" },
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "newest", label: "Newest" },
];

const MAX_PRICE_BY_CURRENCY = {
  NGN: 500000,
  USD: 500,
  GBP: 400,
  EUR: 450,
  CAD: 650,
} as const;

const formatWithCommas = (value: number) =>
  new Intl.NumberFormat("en-NG", { maximumFractionDigits: 0 }).format(value);

const parseDigits = (raw: string) => {
  const digits = raw.replace(/[^0-9]/g, "");
  return digits === "" ? 0 : Number(digits);
};

export function ShopToolbar({ productCount }: { productCount: number }) {
  const currency = useCurrencyStore((s) => s.currency);
  const [mounted, setMounted] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [compareOn, setCompareOn] = React.useState(false);
  const [sortBy, setSortBy] = React.useState<ShopSortOption>("best-selling");
  const [viewMode, setViewMode] = React.useState<ShopViewMode>("grid");

  // Drawer filter states
  const [inStockOnly, setInStockOnly] = React.useState(false);
  const [priceOpen, setPriceOpen] = React.useState(true);

  const filterHover = useHoverFill<HTMLButtonElement>();
  const gridHover = useHoverFill<HTMLButtonElement>();
  const listHover = useHoverFill<HTMLButtonElement>();

  const activeCode = mounted ? currency : "NGN";
  const currencySymbol =
    CURRENCIES.find((c) => c.code === activeCode)?.symbol ?? "₦";
  const maxLimit = MAX_PRICE_BY_CURRENCY[activeCode];

  const [minPrice, setMinPrice] = React.useState(0);
  const [maxPrice, setMaxPrice] = React.useState<number>(maxLimit);

  React.useEffect(() => {
    setMounted(true);
  }, []);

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

  const minPercent = (minPrice / maxLimit) * 100;
  const maxPercent = (maxPrice / maxLimit) * 100;
  const step = activeCode === "NGN" ? 5000 : 10;

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-label="Shop controls"
        className="mx-auto w-full max-w-7xl px-4 pb-6 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col gap-4 border-b border-border pb-5 lg:flex-row lg:items-center lg:justify-between">
          {/* Left: Filter pill + Product count */}
          <div className="flex items-center justify-between gap-4 lg:justify-start">
            <button
              ref={filterHover.ref}
              type="button"
              onClick={() => setDrawerOpen(true)}
              onPointerEnter={filterHover.onPointerEnter}
              onPointerLeave={filterHover.onPointerLeave}
              aria-haspopup="dialog"
              aria-expanded={drawerOpen}
              aria-controls="shop-filter-drawer"
              className={`relative isolate inline-flex items-center gap-2 overflow-hidden rounded-full bg-muted px-5 py-2.5 text-sm font-semibold transition-colors duration-300 cursor-pointer ${
                filterHover.hovered
                  ? "text-secondary-foreground"
                  : "text-foreground"
              }`}
            >
              <HoverFillLayer
                hovered={filterHover.hovered}
                fill={filterHover.fill}
                className="bg-secondary"
              />
              <Filter className="size-4" />
              <span>Filter</span>
              {activeFilterCount > 0 && (
                <span className="flex size-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <p className="text-sm font-medium text-muted-foreground">
              {productCount} {productCount === 1 ? "product" : "products"}
            </p>
          </div>

          {/* Right: Compare toggle + Sort by + View as */}
          <div className="grid grid-cols-[auto_1fr_auto] items-end gap-3 sm:gap-5 lg:flex lg:items-center lg:gap-6">
            {/* Compare Toggle */}
            <div className="flex flex-col gap-1.5 lg:flex-row lg:items-center lg:gap-2.5">
              <span className="text-xs font-semibold text-muted-foreground lg:text-sm lg:text-foreground">
                Compare
              </span>
              <div className="flex h-10 items-center lg:h-auto">
                <button
                  type="button"
                  role="switch"
                  aria-checked={compareOn}
                  aria-label="Compare products"
                  onClick={() => setCompareOn((prev) => !prev)}
                  className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors duration-200 cursor-pointer ${
                    compareOn
                      ? "bg-primary dark:bg-secondary"
                      : "bg-muted-foreground/30"
                  }`}
                >
                  <span
                    className={`inline-block size-5 rounded-full bg-background shadow-sm transition-transform duration-200 ${
                      compareOn ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Sort by */}
            <div className="flex flex-col gap-1.5 lg:flex-row lg:items-center lg:gap-2.5">
              <label
                htmlFor="shop-sort-by"
                className="text-xs font-semibold text-muted-foreground lg:text-sm lg:text-foreground"
              >
                Sort by
              </label>
              <div className="relative">
                <select
                  id="shop-sort-by"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as ShopSortOption)}
                  className="h-10 w-full appearance-none rounded-full border border-border bg-background px-4 pr-9 text-sm font-medium text-foreground outline-none transition-colors focus:border-secondary cursor-pointer lg:w-auto"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden
                  className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-foreground/75"
                />
              </div>
            </div>

            {/* View as */}
            <div className="flex flex-col gap-1.5 lg:flex-row lg:items-center lg:gap-2">
              <span className="text-xs font-semibold text-muted-foreground lg:text-sm lg:text-foreground">
                View as
              </span>
              <div className="flex items-center gap-1.5" role="group" aria-label="View mode">
                <button
                  ref={gridHover.ref}
                  type="button"
                  onClick={() => setViewMode("grid")}
                  onPointerEnter={gridHover.onPointerEnter}
                  onPointerLeave={gridHover.onPointerLeave}
                  aria-pressed={viewMode === "grid"}
                  aria-label="Grid view"
                  className={`relative isolate inline-flex size-10 items-center justify-center overflow-hidden rounded-full transition-colors duration-300 cursor-pointer ${
                    viewMode === "grid"
                      ? gridHover.hovered
                        ? "bg-primary text-secondary-foreground"
                        : "bg-primary text-primary-foreground dark:bg-secondary dark:text-secondary-foreground"
                      : gridHover.hovered
                        ? "border border-secondary bg-background text-secondary-foreground"
                        : "border border-border bg-background text-foreground"
                  }`}
                >
                  <HoverFillLayer
                    hovered={gridHover.hovered}
                    fill={gridHover.fill}
                    className="bg-secondary"
                  />
                  <LayoutGrid className="size-4" />
                </button>
                <button
                  ref={listHover.ref}
                  type="button"
                  onClick={() => setViewMode("list")}
                  onPointerEnter={listHover.onPointerEnter}
                  onPointerLeave={listHover.onPointerLeave}
                  aria-pressed={viewMode === "list"}
                  aria-label="List view"
                  className={`relative isolate inline-flex size-10 items-center justify-center overflow-hidden rounded-full transition-colors duration-300 cursor-pointer ${
                    viewMode === "list"
                      ? listHover.hovered
                        ? "bg-primary text-secondary-foreground"
                        : "bg-primary text-primary-foreground dark:bg-secondary dark:text-secondary-foreground"
                      : listHover.hovered
                        ? "border border-secondary bg-background text-secondary-foreground"
                        : "border border-border bg-background text-foreground"
                  }`}
                >
                  <HoverFillLayer
                    hovered={listHover.hovered}
                    fill={listHover.fill}
                    className="bg-secondary"
                  />
                  <List className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curved Side Filter Drawer */}
      {mounted &&
        createPortal(
          <MotionConfig reducedMotion="user">
            <AnimatePresence>
              {drawerOpen && (
                <motion.div
                  key="shop-filter-drawer"
                  id="shop-filter-drawer"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Filter products"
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

                      {/* Price */}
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
                                    onChange={(e) =>
                                      setMinPrice(
                                        Math.min(Number(e.target.value), maxPrice)
                                      )
                                    }
                                    className="pointer-events-none absolute inset-0 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-foreground [&::-webkit-slider-thumb]:bg-background [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-foreground [&::-moz-range-thumb]:bg-background [&::-moz-range-thumb]:cursor-pointer"
                                  />
                                  <input
                                    type="range"
                                    aria-label="Maximum price"
                                    min={0}
                                    max={maxLimit}
                                    step={step}
                                    value={maxPrice}
                                    onChange={(e) =>
                                      setMaxPrice(
                                        Math.max(Number(e.target.value), minPrice)
                                      )
                                    }
                                    className="pointer-events-none absolute inset-0 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-foreground [&::-webkit-slider-thumb]:bg-background [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-foreground [&::-moz-range-thumb]:bg-background [&::-moz-range-thumb]:cursor-pointer"
                                  />
                                </div>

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

                      {/* Sort by */}
                      <div className="border-b border-border py-5">
                        <label
                          htmlFor="shop-sort-drawer"
                          className="block text-base font-medium text-foreground"
                        >
                          Sort by
                        </label>
                        <div className="relative mt-3">
                          <select
                            id="shop-sort-drawer"
                            value={sortBy}
                            onChange={(e) =>
                              setSortBy(e.target.value as ShopSortOption)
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
                        Apply
                      </button>
                    </div>
                  </motion.aside>
                </motion.div>
              )}
            </AnimatePresence>
          </MotionConfig>,
          document.body
        )}

      {/* Sticky Bottom Compare Bar */}
      {mounted &&
        createPortal(
          <MotionConfig reducedMotion="user">
            <AnimatePresence>
              {compareOn && (
                <motion.div
                  key="shop-compare-bar"
                  role="region"
                  aria-label="Compare products bar"
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "100%", opacity: 0 }}
                  transition={{ type: "spring", stiffness: 340, damping: 34 }}
                  className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur-md shadow-[0_-8px_30px_rgba(33,16,8,0.12)] dark:shadow-[0_-8px_30px_rgba(0,0,0,0.45)]"
                >
                  <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
                    {/* Left: 5 dashed slots + counter */}
                    <div className="flex items-center gap-2.5 sm:gap-3">
                      <div className="flex items-center gap-2 sm:gap-2.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <div
                            key={i}
                            aria-label={`Compare slot ${i + 1}`}
                            className="size-11 sm:size-14 rounded-lg border border-dashed border-muted-foreground/35 bg-muted/60"
                          />
                        ))}
                      </div>
                      <p className="ml-1 text-sm font-semibold text-foreground whitespace-nowrap">
                        Compare (0/5)
                      </p>
                    </div>

                    {/* Right: Compare CTA + Clear All */}
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        disabled
                        className="rounded-full bg-muted-foreground/45 px-7 py-2.5 text-sm font-semibold text-background transition-colors disabled:cursor-not-allowed"
                      >
                        Compare
                      </button>
                      <button
                        type="button"
                        onClick={() => setCompareOn(false)}
                        className="text-sm font-semibold text-foreground underline underline-offset-4 transition-colors hover:text-secondary cursor-pointer"
                      >
                        Clear All
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </MotionConfig>,
          document.body
        )}
    </MotionConfig>
  );
}
