"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ChevronDown } from "lucide-react";
import { SHOP_THE_LOOK } from "@/lib/data/shop-the-look";
import { PRODUCTS } from "@/lib/data/products";
import { toCartItemInput, useCartStore } from "@/store/cart-store";
import { Price } from "@/components/ui/price";
import { HoverFillLayer, useHoverFill } from "@/components/ui/hover-fill";

export function ShopTheLook() {
  const { eyebrow, title, image, items } = SHOP_THE_LOOK;

  const [activeId, setActiveId] = React.useState<string | null>(null);
  const [selectedVariants, setSelectedVariants] = React.useState<Record<string, string>>(() =>
    Object.fromEntries(items.map((item) => [item.id, item.variants[0]]))
  );
  const [added, setAdded] = React.useState(false);

  const {
    ref: ctaRef,
    hovered: ctaHovered,
    fill: ctaFill,
    onPointerEnter: onCtaEnter,
    onPointerLeave: onCtaLeave,
  } = useHoverFill<HTMLButtonElement>();

  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  const handleAddAll = () => {
    let addedAny = false;
    for (const item of items) {
      const product = PRODUCTS.find((p) => p.slug === item.slug);
      if (!product) continue;
      const variant = selectedVariants[item.id] ?? "";
      const [colorPart, sizePart] = variant.includes(" / ")
        ? variant.split(" / ")
        : [product.colors?.[0]?.name ?? null, variant];
      const color =
        product.colors?.find((option) => option.name === colorPart)?.name ??
        product.colors?.[0]?.name ??
        null;
      const size = product.sizes?.length ? (sizePart ?? null) : null;
      if (addItem(toCartItemInput(product, size, color), 1).added > 0) addedAny = true;
    }
    if (addedAny) {
      setAdded(true);
      setTimeout(() => setAdded(false), 2200);
    }
    openCart();
  };

  return (
    <section aria-labelledby="shop-the-look-title" className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left Panel: Products + Add All To Cart */}
        <div className="flex flex-col items-center justify-center bg-muted px-4 py-14 sm:px-8 lg:px-12 lg:py-20">
          <div className="w-full max-w-xl">
            <p className="text-center text-xs font-bold tracking-[0.18em] uppercase text-muted-foreground">
              {eyebrow}
            </p>
            <h2
              id="shop-the-look-title"
              className="font-heading mt-3 text-center text-3xl text-foreground sm:text-4xl"
            >
              {title}
            </h2>

            {/* 3 Product Cards */}
            <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-4">
              {items.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <div
                    key={item.id}
                    onMouseEnter={() => setActiveId(item.id)}
                    onMouseLeave={() => setActiveId(null)}
                    className={`flex flex-col rounded-xl bg-background p-2 sm:p-3 shadow-sm transition-all duration-200 ${
                      isActive ? "ring-2 ring-secondary" : "ring-1 ring-border/60"
                    }`}
                  >
                    <Link
                      href={`/product/${item.slug}`}
                      className="group relative aspect-[3/4] overflow-hidden rounded-lg bg-muted"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(min-width: 1024px) 180px, 33vw"
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </Link>

                    <div className="mt-2 sm:mt-3 flex flex-1 flex-col">
                      <p className="text-[9px] sm:text-[10px] font-bold tracking-[0.1em] sm:tracking-[0.12em] uppercase text-muted-foreground">
                        {item.category}
                      </p>
                      <Link
                        href={`/product/${item.slug}`}
                        className="mt-1 text-xs sm:text-sm font-bold leading-snug text-foreground hover:text-secondary transition-colors"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-1 text-xs sm:text-sm font-medium text-foreground">
                        <Price prices={item.price} />
                      </p>

                      {/* Variant Selector */}
                      <div className="relative mt-auto pt-2.5 sm:pt-3">
                        <label htmlFor={`variant-${item.id}`} className="sr-only">
                          Select variant for {item.name}
                        </label>
                        <select
                          id={`variant-${item.id}`}
                          value={selectedVariants[item.id]}
                          onChange={(event) =>
                            setSelectedVariants((prev) => ({
                              ...prev,
                              [item.id]: event.target.value,
                            }))
                          }
                          className="h-8 sm:h-9 w-full appearance-none rounded-full border border-border bg-background pl-2.5 sm:pl-3.5 pr-6 sm:pr-8 text-[11px] sm:text-xs font-medium text-foreground outline-none focus:border-secondary cursor-pointer"
                        >
                          {item.variants.map((variant) => (
                            <option key={variant} value={variant}>
                              {variant}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          aria-hidden
                          className="pointer-events-none absolute right-2 sm:right-2.5 top-[calc(50%+5px)] size-3 sm:size-3.5 -translate-y-1/2 text-muted-foreground"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Add All To Cart Button */}
            <div className="mt-8 flex justify-center">
              <button
                ref={ctaRef}
                type="button"
                onClick={handleAddAll}
                onPointerEnter={onCtaEnter}
                onPointerLeave={onCtaLeave}
                className={`relative isolate inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-full bg-primary px-9 text-sm font-bold shadow-sm transition-colors duration-300 cursor-pointer ${
                  ctaHovered ? "text-secondary-foreground" : "text-primary-foreground"
                }`}
              >
                <HoverFillLayer
                  hovered={ctaHovered}
                  fill={ctaFill}
                  className="bg-secondary"
                />
                {added ? (
                  <>
                    <Check className="size-4" />
                    <span>Added All To Cart</span>
                  </>
                ) : (
                  <span>Add All To Cart</span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right Panel: Lifestyle Photo with Hotspots */}
        <div className="relative min-h-[460px] lg:min-h-[640px] bg-primary/10">
          <Image
            src={image}
            alt={title}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-top"
          />

          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setActiveId(item.id)}
                onMouseLeave={() => setActiveId(null)}
                onFocus={() => setActiveId(item.id)}
                onBlur={() => setActiveId(null)}
                onClick={() => setActiveId((prev) => (prev === item.id ? null : item.id))}
                aria-label={`Highlight ${item.name}`}
                style={{ left: `${item.hotspot.x}%`, top: `${item.hotspot.y}%` }}
                className={`group absolute -translate-x-1/2 -translate-y-1/2 flex size-8 items-center justify-center rounded-full transition-transform duration-200 cursor-pointer ${
                  isActive
                    ? "scale-125 bg-secondary/45"
                    : "bg-white/35 hover:scale-110 hover:bg-secondary/40"
                }`}
              >
                <span
                  className={`size-3 rounded-full shadow-md transition-colors ${
                    isActive ? "bg-secondary" : "bg-white"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
