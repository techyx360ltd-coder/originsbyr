"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createPortal } from "react-dom";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Filter,
  LayoutGrid,
  List,
  X,
} from "lucide-react";
import { getProductsByIds, type Product } from "@/lib/data/products";
import {
  SHOP_ACCESSORIES,
  SHOP_COLLECTIONS,
  productMatchesAccessory,
  productMatchesCollection,
  productMatchesShopFilters,
  serializeShopSearch,
  type ShopAccessoryId,
  type ShopCollectionId,
  type ShopSearchState,
} from "@/lib/data/shop-taxonomy";
import { ProductCard } from "@/components/product/product-card";
import { Price } from "@/components/ui/price";
import { CURRENCIES, useCurrencyStore } from "@/store/currency-store";
import { MAX_COMPARE, useCompareStore } from "@/store/compare-store";
import { HoverFillLayer, useHoverFill } from "@/components/ui/hover-fill";
import { cn } from "@/lib/utils";

const EMPTY_SEARCH: ShopSearchState = {
  collections: [],
  accessories: [],
  categories: [],
};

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

export function ShopCatalog({
  products,
  initialSearch = EMPTY_SEARCH,
  initialSort = "best-selling",
  preservedQuery,
}: {
  products: Product[];
  initialSearch?: ShopSearchState;
  initialSort?: ShopSortOption;
  preservedQuery?: string;
}) {
  const currency = useCurrencyStore((s) => s.currency);
  const router = useRouter();
  const pathname = usePathname();
  const [mounted, setMounted] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [compareOn, setCompareOn] = React.useState(false);
  const [compareDismissed, setCompareDismissed] = React.useState(false);
  const compareIds = useCompareStore((s) => s.productIds);
  const toggleCompare = useCompareStore((s) => s.toggle);
  const clearCompare = useCompareStore((s) => s.clear);
  const [sortBy, setSortBy] = React.useState<ShopSortOption>(initialSort);
  const [viewMode, setViewMode] = React.useState<ShopViewMode>("grid");

  // Drawer filter states
  const [inStockOnly, setInStockOnly] = React.useState(false);
  const [priceOpen, setPriceOpen] = React.useState(true);
  const [collectionsOpen, setCollectionsOpen] = React.useState(true);
  const [accessoriesOpen, setAccessoriesOpen] = React.useState(true);
  const incomingSearch = serializeShopSearch(initialSearch);
  const [appliedSearch, setAppliedSearch] = React.useState(incomingSearch);
  const [collections, setCollections] = React.useState<ShopCollectionId[]>(
    initialSearch.collections
  );
  const [accessories, setAccessories] = React.useState<ShopAccessoryId[]>(
    initialSearch.accessories
  );
  const [categories, setCategories] = React.useState<string[]>(initialSearch.categories);

  if (incomingSearch !== appliedSearch) {
    setAppliedSearch(incomingSearch);
    setCollections(initialSearch.collections);
    setAccessories(initialSearch.accessories);
    setCategories(initialSearch.categories);
    setSortBy(initialSearch.sort === "newest" ? "newest" : initialSort);
  }

  const searchState: ShopSearchState = {
    collections,
    accessories,
    categories,
    sort: sortBy === "newest" ? "newest" : undefined,
  };

  const applySearch = (next: ShopSearchState) => {
    setCollections(next.collections);
    setAccessories(next.accessories);
    setCategories(next.categories);
    const params = new URLSearchParams();
    if (preservedQuery) params.set("q", preservedQuery);
    const shopQuery = new URLSearchParams(serializeShopSearch(next));
    shopQuery.forEach((value, key) => params.set(key, value));
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const toggleCollection = (id: ShopCollectionId) => {
    applySearch({
      ...searchState,
      collections: collections.includes(id)
        ? collections.filter((item) => item !== id)
        : [...collections, id],
      categories: [],
    });
  };

  const toggleAccessory = (id: ShopAccessoryId) => {
    applySearch({
      ...searchState,
      accessories: accessories.includes(id)
        ? accessories.filter((item) => item !== id)
        : [...accessories, id],
      categories: [],
    });
  };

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

  const toggleCompareProduct = (id: string) => {
    toggleCompare(id);
  };

  const compareVisible = compareOn || (!compareDismissed && mounted && compareIds.length > 0);

  const resetFilters = () => {
    setInStockOnly(false);
    setMinPrice(0);
    setMaxPrice(maxLimit);
    applySearch(EMPTY_SEARCH);
  };

  const priceActive = minPrice > 0 || maxPrice < maxLimit;
  const rangeFilterCount =
    collections.length + accessories.length + categories.length;
  const activeFilterCount =
    (inStockOnly ? 1 : 0) + (priceActive ? 1 : 0) + rangeFilterCount;

  const filteredProducts = React.useMemo(() => {
    const list = products.filter((product) => {
      const amount = product.price[activeCode];
      if (amount < minPrice || amount > maxPrice) return false;
      if (inStockOnly && product.stock <= 0) return false;
      return productMatchesShopFilters(product, {
        collections,
        accessories,
        categories,
      });
    });

    if (sortBy === "price-asc") {
      return [...list].sort(
        (a, b) => a.price[activeCode] - b.price[activeCode]
      );
    }
    if (sortBy === "price-desc") {
      return [...list].sort(
        (a, b) => b.price[activeCode] - a.price[activeCode]
      );
    }
    if (sortBy === "newest") {
      return [...list].sort(
        (a, b) =>
          Number(b.badges.includes("new")) - Number(a.badges.includes("new"))
      );
    }
    if (sortBy === "best-selling") {
      return [...list].sort(
        (a, b) =>
          Number(b.tabs.includes("best-sellers")) -
          Number(a.tabs.includes("best-sellers"))
      );
    }
    return list;
  }, [
    products,
    activeCode,
    minPrice,
    maxPrice,
    sortBy,
    inStockOnly,
    collections,
    accessories,
    categories,
  ]);

  const collectionCounts = React.useMemo(() => {
    const counts = Object.fromEntries(SHOP_COLLECTIONS.map((item) => [item.id, 0])) as Record<
      ShopCollectionId,
      number
    >;
    for (const product of products) {
      for (const item of SHOP_COLLECTIONS) {
        if (productMatchesCollection(product, item.id)) counts[item.id] += 1;
      }
    }
    return counts;
  }, [products]);

  const accessoryCounts = React.useMemo(() => {
    const counts = Object.fromEntries(SHOP_ACCESSORIES.map((item) => [item.id, 0])) as Record<
      ShopAccessoryId,
      number
    >;
    for (const product of products) {
      for (const item of SHOP_ACCESSORIES) {
        if (productMatchesAccessory(product, item.id)) counts[item.id] += 1;
      }
    }
    return counts;
  }, [products]);

  const activeChips = [
    ...collections.map((id) => ({
      key: `collection-${id}`,
      label: SHOP_COLLECTIONS.find((item) => item.id === id)?.label ?? id,
      clear: () => toggleCollection(id),
    })),
    ...accessories.map((id) => ({
      key: `accessory-${id}`,
      label:
        id === "new-arrivals"
          ? "New accessory arrivals"
          : (SHOP_ACCESSORIES.find((item) => item.id === id)?.label ?? id),
      clear: () => toggleAccessory(id),
    })),
    ...categories.map((category) => ({
      key: `category-${category}`,
      label: category,
      clear: () =>
        applySearch({
          ...searchState,
          categories: categories.filter((item) => item !== category),
        }),
    })),
  ];

  const comparedProducts = React.useMemo(
    () => getProductsByIds(compareIds),
    [compareIds]
  );

  const minPercent = (minPrice / maxLimit) * 100;
  const maxPercent = (maxPrice / maxLimit) * 100;
  const step = activeCode === "NGN" ? 5000 : 10;

  return (
    <MotionConfig reducedMotion="user">
      {/* Toolbar */}
      <section
        aria-label="Shop controls"
        className="sticky top-16 z-30 mx-auto mb-6 w-full max-w-7xl bg-background px-4 pt-4 sm:top-20 sm:px-6 lg:px-8"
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
              {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "product" : "products"}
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
                  aria-checked={compareVisible}
                  aria-label="Compare products"
                  onClick={() => {
                    if (compareVisible) {
                      setCompareOn(false);
                      setCompareDismissed(true);
                    } else {
                      setCompareOn(true);
                      setCompareDismissed(false);
                    }
                  }}
                  className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors duration-200 cursor-pointer ${
                    compareVisible
                      ? "bg-primary dark:bg-secondary"
                      : "bg-muted-foreground/30"
                  }`}
                >
                  <span
                    className={`inline-block size-5 rounded-full bg-background shadow-sm transition-transform duration-200 ${
                      compareVisible ? "translate-x-6" : "translate-x-1"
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
                  onChange={(e) => {
                    const next = e.target.value as ShopSortOption;
                    setSortBy(next);
                    applySearch({
                      ...searchState,
                      sort: next === "newest" ? "newest" : undefined,
                    });
                  }}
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
              <div
                className="flex items-center gap-1.5"
                role="group"
                aria-label="View mode"
              >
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

        {activeChips.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pb-4 pt-4">
            {activeChips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={chip.clear}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-foreground cursor-pointer"
              >
                {chip.label}
                <X className="size-3.5" />
              </button>
            ))}
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-semibold text-muted-foreground underline-offset-4 hover:text-foreground hover:underline cursor-pointer"
            >
              Clear all
            </button>
          </div>
        )}
      </section>

      {/* Product Grid / List */}
      <section
        aria-label="Products"
        className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${
          compareVisible ? "pb-32" : "pb-16 lg:pb-24"
        }`}
      >
        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card px-6 py-16 text-center">
            <p className="font-heading text-2xl text-foreground">
              No products match your filters
            </p>
            <p className="mt-2 text-base text-muted-foreground">
              Try another collection or accessory, or reset the filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 rounded-full bg-primary px-7 py-3 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : viewMode === "grid" ? (
          <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
            {filteredProducts.map((product) => {
              const isSelected = compareIds.includes(product.id);
              const limitReached = !isSelected && compareIds.length >= MAX_COMPARE;
              return (
                <li key={product.id} className="relative">
                  <ProductCard product={product} />

                  {/* Compare Checkbox Overlay */}
                  <AnimatePresence>
                    {compareVisible && (
                      <motion.button
                        type="button"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.18 }}
                        onClick={() => toggleCompareProduct(product.id)}
                        disabled={limitReached}
                        aria-pressed={isSelected}
                        aria-label={
                          isSelected
                            ? `Remove ${product.name} from compare`
                            : `Add ${product.name} to compare`
                        }
                        className={`absolute right-2.5 top-2.5 z-10 inline-flex size-7 items-center justify-center rounded-md border-2 shadow-sm transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-45 ${
                          isSelected
                            ? "border-secondary bg-secondary text-secondary-foreground"
                            : "border-white/90 bg-background/90 text-transparent hover:border-secondary"
                        }`}
                      >
                        <Check className="size-4 stroke-[3]" />
                      </motion.button>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        ) : (
          <ul className="space-y-4">
            {filteredProducts.map((product) => {
              const isSelected = compareIds.includes(product.id);
              const limitReached = !isSelected && compareIds.length >= MAX_COMPARE;
              const onSale = Boolean(product.compareAtPrice);
              return (
                <li
                  key={product.id}
                  className={`relative flex items-center gap-4 rounded-xl border bg-card p-3 sm:gap-6 sm:p-4 transition-colors ${
                    isSelected ? "border-secondary" : "border-border"
                  }`}
                >
                  <Link
                    href={`/product/${product.slug}`}
                    className="relative h-28 w-22 shrink-0 overflow-hidden rounded-lg bg-muted sm:h-36 sm:w-28"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="112px"
                      className="object-cover object-top"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col gap-1.5">
                    <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-muted-foreground">
                      {product.category}
                    </p>
                    <Link
                      href={`/product/${product.slug}`}
                      className="text-base font-bold text-foreground transition-colors hover:text-secondary sm:text-lg"
                    >
                      {product.name}
                    </Link>
                    <p className="flex items-baseline gap-2 text-sm sm:text-base">
                      <span
                        className={
                          onSale
                            ? "font-semibold text-[#b4432a]"
                            : "font-medium text-foreground"
                        }
                      >
                        <Price prices={product.price} />
                      </span>
                      {product.compareAtPrice && (
                        <span className="text-muted-foreground line-through">
                          <Price prices={product.compareAtPrice} />
                        </span>
                      )}
                    </p>
                  </div>

                  <AnimatePresence>
                    {compareVisible && (
                      <motion.button
                        type="button"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.18 }}
                        onClick={() => toggleCompareProduct(product.id)}
                        disabled={limitReached}
                        aria-pressed={isSelected}
                        aria-label={
                          isSelected
                            ? `Remove ${product.name} from compare`
                            : `Add ${product.name} to compare`
                        }
                        className={`inline-flex size-7 shrink-0 items-center justify-center rounded-md border-2 transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-45 ${
                          isSelected
                            ? "border-secondary bg-secondary text-secondary-foreground"
                            : "border-border bg-background text-transparent hover:border-secondary"
                        }`}
                      >
                        <Check className="size-4 stroke-[3]" />
                      </motion.button>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        )}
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

                      <FilterAccordion
                        title="Collections"
                        open={collectionsOpen}
                        onToggle={() => setCollectionsOpen((prev) => !prev)}
                      >
                        <FilterGroup
                          label="Range"
                          options={SHOP_COLLECTIONS.filter((item) => item.group === "range").map(
                            (item) => ({
                              id: item.id,
                              label: item.label,
                              count: collectionCounts[item.id],
                              checked: collections.includes(item.id),
                              onToggle: () => toggleCollection(item.id),
                            })
                          )}
                        />
                        <FilterGroup
                          label="Edits"
                          options={SHOP_COLLECTIONS.filter((item) => item.group === "edit").map(
                            (item) => ({
                              id: item.id,
                              label: item.label,
                              count: collectionCounts[item.id],
                              checked: collections.includes(item.id),
                              onToggle: () => toggleCollection(item.id),
                            })
                          )}
                        />
                      </FilterAccordion>

                      <FilterAccordion
                        title="Accessories"
                        open={accessoriesOpen}
                        onToggle={() => setAccessoriesOpen((prev) => !prev)}
                      >
                        <FilterGroup
                          options={SHOP_ACCESSORIES.map((item) => ({
                            id: item.id,
                            label: item.label,
                            count: accessoryCounts[item.id],
                            checked: accessories.includes(item.id),
                            onToggle: () => toggleAccessory(item.id),
                          }))}
                        />
                      </FilterAccordion>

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
                            onChange={(e) => {
                              const next = e.target.value as ShopSortOption;
                              setSortBy(next);
                              applySearch({
                                ...searchState,
                                sort: next === "newest" ? "newest" : undefined,
                              });
                            }}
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
                        View ({filteredProducts.length})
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
              {compareVisible && (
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
                    {/* Left: 5 slots + counter */}
                    <div className="flex items-center gap-2.5 sm:gap-3">
                      <div className="flex items-center gap-2 sm:gap-2.5">
                        {Array.from({ length: MAX_COMPARE }).map((_, i) => {
                          const item = comparedProducts[i];
                          return item ? (
                            <div
                              key={item.id}
                              className="relative size-11 sm:size-14 overflow-visible rounded-lg border border-secondary bg-muted"
                            >
                              <div className="relative h-full w-full overflow-hidden rounded-[7px]">
                                <Image
                                  src={item.image}
                                  alt={item.name}
                                  fill
                                  sizes="56px"
                                  className="object-cover object-top"
                                />
                              </div>
                              <button
                                type="button"
                                onClick={() => toggleCompareProduct(item.id)}
                                aria-label={`Remove ${item.name}`}
                                className="absolute -right-1.5 -top-1.5 inline-flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm hover:bg-secondary hover:text-secondary-foreground cursor-pointer"
                              >
                                <X className="size-3" />
                              </button>
                            </div>
                          ) : (
                            <div
                              key={`slot-${i}`}
                              aria-label={`Empty compare slot ${i + 1}`}
                              className="size-11 sm:size-14 rounded-lg border border-dashed border-muted-foreground/35 bg-muted/60"
                            />
                          );
                        })}
                      </div>
                      <p className="ml-1 text-sm font-semibold text-foreground whitespace-nowrap">
                        Compare ({comparedProducts.length}/{MAX_COMPARE})
                      </p>
                    </div>

                    {/* Right: Compare CTA + Clear All */}
                    <div className="flex items-center gap-4">
                      {comparedProducts.length >= 2 ? (
                        <Link
                          href="/compare"
                          className="rounded-full bg-primary px-7 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:opacity-90 dark:bg-secondary dark:text-secondary-foreground"
                        >
                          Compare
                        </Link>
                      ) : (
                        <button
                          type="button"
                          disabled
                          className="rounded-full bg-muted-foreground/45 px-7 py-2.5 text-sm font-semibold text-background cursor-not-allowed"
                        >
                          Compare
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={clearCompare}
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

function FilterAccordion({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-border py-5">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between text-base font-medium text-foreground cursor-pointer"
      >
        <span>{title}</span>
        <ChevronUp
          className={`size-5 text-foreground/80 transition-transform duration-200 ${
            open ? "rotate-0" : "rotate-180"
          }`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="pt-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FilterGroup({
  label,
  options,
}: {
  label?: string;
  options: {
    id: string;
    label: string;
    count: number;
    checked: boolean;
    onToggle: () => void;
  }[];
}) {
  return (
    <div className={label ? "mb-4 last:mb-0" : undefined}>
      {label && (
        <p className="mb-2 text-[11px] font-bold tracking-[0.12em] uppercase text-muted-foreground">
          {label}
        </p>
      )}
      <ul className="space-y-1">
        {options.map((option) => {
          const disabled = option.count === 0 && !option.checked;
          return (
            <li key={option.id}>
              <button
                type="button"
                role="checkbox"
                aria-checked={option.checked}
                disabled={disabled}
                onClick={option.onToggle}
                className={cn(
                  "flex w-full items-center justify-between rounded-lg px-2 py-2 text-left text-sm transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-40",
                  option.checked ? "bg-muted font-semibold" : "hover:bg-muted/70"
                )}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={cn(
                      "flex size-5 items-center justify-center rounded border",
                      option.checked
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background"
                    )}
                  >
                    {option.checked && <Check className="size-3.5 stroke-[3]" />}
                  </span>
                  {option.label}
                </span>
                <span className="tabular-nums text-muted-foreground">{option.count}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
