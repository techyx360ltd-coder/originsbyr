"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Check,
  Globe,
  Heart,
  RotateCcw,
  Ruler,
  ScanFace,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { multiplyPrice, type Product } from "@/lib/data/products";
import type { ProductContent, ReviewSummary } from "@/lib/data/product-content";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/data/commerce";
import { useProductPurchase } from "@/components/product/use-product-purchase";
import { SizeSelector } from "@/components/product/size-selector";
import { ColorSelector } from "@/components/product/color-selector";
import { LowStockBar } from "@/components/product/low-stock-bar";
import { ProductHelpShare } from "@/components/product/product-help-share";
import { ProductAccordion } from "@/components/product/detail/product-accordion";
import { SizeGuideDialog } from "@/components/product/detail/size-guide-dialog";
import { Price } from "@/components/ui/price";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { StarRating } from "@/components/ui/star-rating";
import { HoverFillLayer, useHoverFill } from "@/components/ui/hover-fill";
import { useWishlistStore } from "@/store/wishlist-store";
import { useMounted } from "@/lib/use-mounted";
import { cn } from "@/lib/utils";

export function ProductInfo({
  product,
  content,
  reviewSummary,
}: {
  product: Product;
  content: ProductContent;
  reviewSummary: ReviewSummary;
}) {
  const purchase = useProductPurchase(product);
  const mounted = useMounted();
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const wishlisted = useWishlistStore((s) => s.productIds.includes(product.id)) && mounted;
  const [sizeGuideOpen, setSizeGuideOpen] = React.useState(false);
  const [ctaOutOfView, setCtaOutOfView] = React.useState(false);

  const sizeGroupRef = React.useRef<HTMLDivElement>(null);
  const colorGroupRef = React.useRef<HTMLDivElement>(null);
  const ctaRowRef = React.useRef<HTMLDivElement>(null);
  const soldOut = product.stock === 0;
  const disabled = soldOut || purchase.atLimit;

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
    const node = ctaRowRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      setCtaOutOfView(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const closeSizeGuide = React.useCallback(() => setSizeGuideOpen(false), []);

  const handleAddToCart = () => {
    const outcome = purchase.addToCart();
    if (outcome === "needs-color") {
      colorGroupRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    } else if (outcome === "needs-size") {
      sizeGroupRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const discount = product.compareAtPrice
    ? Math.round((1 - product.price.NGN / product.compareAtPrice.NGN) * 100)
    : 0;

  const ctaLabel = soldOut ? (
    "Sold out"
  ) : purchase.atLimit ? (
    "Maximum already in cart"
  ) : (
    <>
      Add to cart <span className="mx-1 opacity-60">·</span>
      <Price prices={multiplyPrice(product.price, purchase.quantity)} />
    </>
  );

  const perks = [
    {
      icon: Truck,
      title: "Free shipping",
      text: (
        <>
          On orders over <Price prices={FREE_SHIPPING_THRESHOLD} />
        </>
      ),
    },
    { icon: Globe, title: "Worldwide delivery", text: "To Nigeria and the diaspora" },
    { icon: RotateCcw, title: "14-day returns", text: "Easy exchanges and returns" },
    { icon: ShieldCheck, title: "Secure payments", text: "Encrypted checkout" },
  ];

  const accordionItems = [
    {
      id: "details",
      title: "Details and fit",
      content: (
        <>
          <ul className="list-disc space-y-1.5 pl-5">
            {content.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
          {content.fit && <p className="mt-3">{content.fit}</p>}
        </>
      ),
    },
    {
      id: "materials",
      title: "Materials and care",
      content: (
        <>
          <p>{content.materials}</p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5">
            {content.care.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </>
      ),
    },
    {
      id: "shipping",
      title: "Shipping and returns",
      content: (
        <>
          <ul className="space-y-1.5">
            <li><span className="font-bold text-foreground">Lagos:</span> 1–3 business days</li>
            <li><span className="font-bold text-foreground">Rest of Nigeria:</span> 3–5 business days</li>
            <li><span className="font-bold text-foreground">UK, US, Canada and Europe:</span> 5–10 business days</li>
          </ul>
          <p className="mt-3">
            Duties and import taxes may apply to international orders. Unworn items with tags
            attached can be returned within 14 days of delivery.
          </p>
          <Link
            href="/shipping-and-returns"
            className="mt-3 inline-flex items-center gap-1 font-bold text-foreground underline-offset-4 hover:text-secondary hover:underline"
          >
            Read our shipping and returns policy
            <ArrowRight className="size-3" />
          </Link>
        </>
      ),
    },
  ];

  return (
    <div>
      <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-muted-foreground">
        {product.category}
      </p>
      <div className="mt-2 flex items-start justify-between gap-3">
        <h1 className="font-heading text-3xl leading-tight sm:text-4xl">{product.name}</h1>
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-pressed={wishlisted}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          title={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={cn(
            "mt-1 flex size-10 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer lg:hidden",
            wishlisted
              ? "border-primary bg-primary text-secondary"
              : "border-border text-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground"
          )}
        >
          <Heart className={cn("size-4", wishlisted && "fill-current")} />
        </button>
      </div>

      {reviewSummary.count > 0 && (
        <a
          href="#reviews"
          className="mt-3 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <StarRating rating={reviewSummary.average} />
          <span className="font-bold text-foreground">{reviewSummary.average.toFixed(1)}</span>
          <span className="underline underline-offset-4">
            {reviewSummary.count} {reviewSummary.count === 1 ? "review" : "reviews"}
          </span>
        </a>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <span className={cn("text-2xl font-bold", product.compareAtPrice && "text-[#b4432a]")}>
          <Price prices={product.price} />
        </span>
        {product.compareAtPrice && (
          <>
            <span className="text-lg text-muted-foreground line-through">
              <Price prices={product.compareAtPrice} />
            </span>
            <span className="rounded-full bg-[#b4432a]/10 px-2.5 py-1 text-xs font-bold text-[#b4432a]">
              Save {discount}%
            </span>
          </>
        )}
      </div>
      <p className="mt-1.5 text-sm text-foreground/70">
        Tax included. Shipping calculated at checkout.
      </p>

      <p className="mt-6 text-base leading-relaxed text-foreground/85">{product.description}</p>

      <div className="my-7 h-px bg-border" />

      <div ref={colorGroupRef}>
        <ColorSelector
          colors={product.colors}
          value={purchase.color}
          onChange={purchase.selectColor}
          error={purchase.colorError}
        />
      </div>

      <div className="mt-6">
      <SizeSelector
        ref={sizeGroupRef}
        sizes={product.sizes}
        value={purchase.size}
        onChange={purchase.selectSize}
        error={purchase.sizeError}
        action={
          <button
            type="button"
            onClick={() => setSizeGuideOpen(true)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline-offset-4 transition-colors hover:text-secondary hover:underline cursor-pointer"
          >
            <Ruler className="size-4" />
            Size guide
          </button>
        }
      />
      </div>

      <LowStockBar stock={product.stock} className="mt-6" />

      <div ref={ctaRowRef} className="mt-6 flex items-stretch gap-3">
        {!soldOut && (
          <QuantityStepper
            value={purchase.quantity}
            max={Math.max(1, purchase.available)}
            onChange={purchase.setQuantity}
          />
        )}

        <button
          ref={ctaRef}
          type="button"
          onClick={handleAddToCart}
          onPointerEnter={disabled ? undefined : onCtaEnter}
          onPointerLeave={disabled ? undefined : onCtaLeave}
          disabled={disabled}
          className={cn(
            "relative isolate inline-flex h-12 min-w-0 flex-1 items-center justify-center gap-2 overflow-hidden rounded-full bg-primary px-4 text-sm font-bold shadow-sm transition-colors duration-300 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 sm:px-5",
            ctaHovered && !disabled ? "text-secondary-foreground" : "text-primary-foreground"
          )}
        >
          {!disabled && <HoverFillLayer hovered={ctaHovered} fill={ctaFill} className="bg-secondary" />}
          <span className="whitespace-nowrap">{ctaLabel}</span>
        </button>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-pressed={wishlisted}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          title={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className={cn(
            "hidden size-12 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer lg:flex",
            wishlisted
              ? "border-primary bg-primary text-secondary"
              : "border-border text-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground"
          )}
        >
          <motion.span key={String(wishlisted)} initial={{ scale: 0.6 }} animate={{ scale: 1 }}>
            <Heart className={cn("size-5", wishlisted && "fill-current")} />
          </motion.span>
        </button>
      </div>

      <Link
        ref={tryOnRef}
        href={`/try-on?product=${product.slug}`}
        onPointerEnter={onTryOnEnter}
        onPointerLeave={onTryOnLeave}
        className={cn(
          "relative isolate mt-3 flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-full border border-primary text-sm font-bold transition-colors duration-300 dark:border-secondary",
          tryOnHovered ? "text-primary-foreground" : "text-foreground"
        )}
      >
        <HoverFillLayer hovered={tryOnHovered} fill={tryOnFill} className="bg-primary" />
        <ScanFace className="size-4" />
        Try this on me
      </Link>

      {purchase.inCart > 0 && (
        <p className="mt-3 flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground">
          <Check className="size-3.5 text-secondary" />
          You have {purchase.inCart}
          {purchase.color ? ` in ${purchase.color}` : ""}
          {purchase.size ? ` · size ${purchase.size}` : ""} in your cart.
          <Link
            href="/cart"
            className="inline-flex items-center gap-1 font-bold text-foreground underline-offset-4 hover:text-secondary hover:underline"
          >
            View cart
            <ArrowRight className="size-3" />
          </Link>
        </p>
      )}

      <ul className="mt-8 grid grid-cols-2 gap-3">
        {perks.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex items-start gap-3 rounded-xl bg-muted/60 p-3.5">
            <Icon className="mt-0.5 size-5 shrink-0 text-secondary" />
            <span className="min-w-0">
              <span className="block text-sm font-bold">{title}</span>
              <span className="block text-xs leading-relaxed text-foreground/75">{text}</span>
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <ProductAccordion items={accordionItems} defaultOpen="details" />
      </div>

      <div className="mt-6">
        <ProductHelpShare slug={product.slug} name={product.name} />
      </div>

      {purchase.needsSize && (
        <SizeGuideDialog open={sizeGuideOpen} onClose={closeSizeGuide} selectedSize={purchase.size} />
      )}

      <AnimatePresence>
        {ctaOutOfView && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 36 }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 py-3 shadow-[0_-8px_24px_rgba(0,0,0,0.08)] backdrop-blur-md lg:hidden"
          >
            <div className="flex items-center gap-3">
              <div className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-muted">
                <Image src={product.image} alt="" fill sizes="48px" className="object-cover object-top" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold">{product.name}</p>
                <p className="text-xs text-muted-foreground">
                  <Price prices={product.price} />
                  {purchase.color && <> · {purchase.color}</>}
                  {purchase.size && <> · Size {purchase.size}</>}
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={disabled}
                className="h-11 shrink-0 rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground transition-opacity disabled:opacity-50 cursor-pointer"
              >
                {soldOut
                  ? "Sold out"
                  : purchase.atLimit
                    ? "Max in cart"
                    : purchase.needsColor && !purchase.color
                      ? "Select colour"
                      : purchase.needsSize && !purchase.size
                        ? "Select size"
                        : "Add to cart"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
