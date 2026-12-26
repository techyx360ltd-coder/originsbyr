"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { ArrowRight, Check, ChevronLeft, ChevronRight, ScanFace, X } from "lucide-react";
import { getProductImages, multiplyPrice, type Product } from "@/lib/data/products";
import { useQuickViewStore } from "@/store/quick-view-store";
import { useProductPurchase } from "@/components/product/use-product-purchase";
import { SizeSelector } from "@/components/product/size-selector";
import { ColorSelector } from "@/components/product/color-selector";
import { LowStockBar } from "@/components/product/low-stock-bar";
import { ProductHelpShare } from "@/components/product/product-help-share";
import { Price } from "@/components/ui/price";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { HoverFillLayer, useHoverFill } from "@/components/ui/hover-fill";
import { useMounted } from "@/lib/use-mounted";
import { cn } from "@/lib/utils";

const SWIPE_THRESHOLD = 50;

const slide: Variants = {
  enter: (direction: number) => ({ x: direction >= 0 ? "100%" : "-100%" }),
  center: { x: "0%" },
  exit: (direction: number) => ({ x: direction >= 0 ? "-100%" : "100%" }),
};

function QuickViewGallery({ product }: { product: Product }) {
  const images = getProductImages(product);
  const [[index, direction], setSlide] = React.useState<[number, number]>([0, 1]);
  const multiple = images.length > 1;

  const goTo = (target: number) => {
    const next = (target + images.length) % images.length;
    setSlide([next, target > index ? 1 : -1]);
  };

  return (
    <div className="group/gallery relative h-[42vh] shrink-0 overflow-hidden bg-muted sm:h-full">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={index}
          custom={direction}
          variants={slide}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          drag={multiple ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={(_, info) => {
            if (info.offset.x < -SWIPE_THRESHOLD) goTo(index + 1);
            else if (info.offset.x > SWIPE_THRESHOLD) goTo(index - 1);
          }}
          className="absolute inset-0 touch-pan-y"
        >
          <Image
            src={images[index]}
            alt={index === 0 ? product.name : `${product.name} (view ${index + 1})`}
            fill
            priority={index === 0}
            sizes="(min-width: 640px) 50vw, 100vw"
            draggable={false}
            className="object-cover object-top select-none"
          />
        </motion.div>
      </AnimatePresence>

      {multiple && (
        <>
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 z-10 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-foreground shadow-md opacity-0 transition-all duration-300 hover:bg-primary hover:text-primary-foreground group-hover/gallery:opacity-100 sm:flex cursor-pointer"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            aria-label="Next image"
            className="absolute right-3 top-1/2 z-10 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-foreground shadow-md opacity-0 transition-all duration-300 hover:bg-primary hover:text-primary-foreground group-hover/gallery:opacity-100 sm:flex cursor-pointer"
          >
            <ChevronRight className="size-4" />
          </button>

          <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2.5 rounded-full bg-background/90 px-3.5 py-2 shadow-md">
            {images.map((src, i) => (
              <button
                key={src + i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show image ${i + 1}`}
                aria-current={i === index}
                className={cn(
                  "size-2 rounded-full transition-all duration-300 cursor-pointer",
                  i === index
                    ? "bg-transparent ring-2 ring-primary ring-offset-1 ring-offset-background"
                    : "bg-foreground/70 hover:bg-foreground"
                )}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function QuickViewPanel({ product, onClose }: { product: Product; onClose: () => void }) {
  const {
    size,
    color,
    selectSize,
    selectColor,
    sizeError,
    colorError,
    quantity: effectiveQuantity,
    setQuantity,
    available,
    inCart,
    atLimit,
    addToCart,
  } = useProductPurchase(product);
  const onSale = Boolean(product.compareAtPrice);

  const closeRef = React.useRef<HTMLButtonElement>(null);
  const sizeGroupRef = React.useRef<HTMLDivElement>(null);
  const colorGroupRef = React.useRef<HTMLDivElement>(null);

  const {
    ref: ctaRef,
    hovered: ctaHovered,
    fill: ctaFill,
    onPointerEnter: onCtaEnter,
    onPointerLeave: onCtaLeave,
  } = useHoverFill<HTMLButtonElement>();

  const {
    ref: tryOnRef,
    hovered: tryOnHovered,
    fill: tryOnFill,
    onPointerEnter: onTryOnEnter,
    onPointerLeave: onTryOnLeave,
  } = useHoverFill<HTMLAnchorElement>();

  React.useEffect(() => {
    closeRef.current?.focus();
  }, []);

  const handleAddToCart = () => {
    const outcome = addToCart();
    if (outcome === "needs-color") {
      colorGroupRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    } else if (outcome === "needs-size") {
      sizeGroupRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    } else if (outcome === "added") {
      onClose();
    }
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      initial={{ opacity: 0, y: 40, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 40, scale: 0.98 }}
      transition={{ type: "spring", stiffness: 320, damping: 32 }}
      className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-t-2xl bg-background text-foreground shadow-2xl sm:grid sm:h-[min(680px,90vh)] sm:grid-cols-2 sm:rounded-2xl"
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close quick view"
        className="absolute right-3 top-3 z-20 flex size-10 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-sm transition-colors hover:bg-primary hover:text-primary-foreground cursor-pointer"
      >
        <X className="size-4" />
      </button>

      <QuickViewGallery product={product} />

      <div className="flex min-h-0 flex-1 flex-col">
        <div className="flex-1 overflow-y-auto px-5 pt-6 pb-6 sm:px-10 sm:pt-10">
          {/* Name and price */}
          <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-muted-foreground">
            {product.category}
          </p>
          <h2
            id="quick-view-title"
            className="font-heading mt-2 pr-10 text-2xl leading-tight sm:text-3xl"
          >
            {product.name}
          </h2>
          <p className="mt-3 flex items-baseline gap-3 text-xl">
            <span className={onSale ? "font-bold text-[#b4432a]" : "font-bold"}>
              <Price prices={product.price} />
            </span>
            {product.compareAtPrice && (
              <span className="text-base text-muted-foreground line-through">
                <Price prices={product.compareAtPrice} />
              </span>
            )}
          </p>

          {/* Description */}
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          <div className="my-6 h-px bg-border" />

          <div ref={colorGroupRef}>
            <ColorSelector
              colors={product.colors}
              value={color}
              onChange={selectColor}
              error={colorError}
            />
          </div>

          <div className="mt-6">
            <SizeSelector
              ref={sizeGroupRef}
              sizes={product.sizes}
              value={size}
              onChange={selectSize}
              error={sizeError}
            />
          </div>

          <LowStockBar stock={product.stock} className="mt-6" />

          {/* Quantity + Add to cart */}
          <div className="mt-6 flex items-stretch gap-3">
            <QuantityStepper
              value={effectiveQuantity}
              max={Math.max(1, available)}
              onChange={setQuantity}
            />

            <button
              ref={ctaRef}
              type="button"
              onClick={handleAddToCart}
              onPointerEnter={atLimit ? undefined : onCtaEnter}
              onPointerLeave={atLimit ? undefined : onCtaLeave}
              disabled={atLimit}
              className={cn(
                "relative isolate inline-flex h-12 flex-1 items-center justify-center gap-2 overflow-hidden rounded-full bg-primary px-5 text-sm font-bold shadow-sm transition-colors duration-300 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50",
                ctaHovered && !atLimit ? "text-secondary-foreground" : "text-primary-foreground"
              )}
            >
              {!atLimit && (
                <HoverFillLayer hovered={ctaHovered} fill={ctaFill} className="bg-secondary" />
              )}
              {atLimit ? (
                <span>Maximum already in cart</span>
              ) : (
                <span>
                  Add to cart <span className="mx-1 opacity-60">·</span>
                  <Price prices={multiplyPrice(product.price, effectiveQuantity)} />
                </span>
              )}
            </button>
          </div>

          <Link
            ref={tryOnRef}
            href={`/try-on?product=${product.slug}`}
            onClick={onClose}
            onPointerEnter={onTryOnEnter}
            onPointerLeave={onTryOnLeave}
            className={cn(
              "relative isolate mt-3 flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-full border border-primary text-sm font-bold transition-colors duration-300",
              tryOnHovered ? "text-primary-foreground" : "text-foreground"
            )}
          >
            <HoverFillLayer hovered={tryOnHovered} fill={tryOnFill} className="bg-primary" />
            <ScanFace className="size-4" />
            Try this on me
          </Link>

          {inCart > 0 && (
            <p className="mt-3 flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground">
              <Check className="size-3.5 text-secondary" />
              You have {inCart}
              {color ? ` in ${color}` : ""}
              {size ? ` · size ${size}` : ""} in your cart.
              <Link
                href="/cart"
                onClick={onClose}
                className="inline-flex items-center gap-1 font-bold text-foreground underline-offset-4 hover:text-secondary hover:underline"
              >
                View cart
                <ArrowRight className="size-3" />
              </Link>
            </p>
          )}

          <div className="mt-6">
            <ProductHelpShare slug={product.slug} name={product.name} onNavigate={onClose} />
          </div>
        </div>

        {/* View full details */}
        <Link
          href={`/product/${product.slug}`}
          onClick={onClose}
          className="group flex shrink-0 items-center justify-between border-t border-border px-5 py-4 text-sm font-bold transition-colors hover:bg-muted sm:px-10 sm:py-5"
        >
          View full details
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.div>
  );
}

export function QuickViewModal() {
  const product = useQuickViewStore((s) => s.product);
  const close = useQuickViewStore((s) => s.close);
  const mounted = useMounted();

  React.useEffect(() => {
    if (!product) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [product, close]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {product && (
        <motion.div
          key="quick-view"
          className="fixed inset-0 z-[110] flex items-end justify-center sm:items-center sm:p-6"
        >
          <motion.div
            aria-hidden
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 bg-black/55 backdrop-blur-sm"
          />
          <QuickViewPanel key={product.id} product={product} onClose={close} />
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
