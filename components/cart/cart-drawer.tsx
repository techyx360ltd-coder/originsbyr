"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Info,
  Lock,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import {
  type CartItem,
  cartSubtotal,
  selectCartCount,
  useCartStore,
} from "@/store/cart-store";
import { useCurrencyStore } from "@/store/currency-store";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/data/commerce";
import { PRODUCTS, type Price as PriceRecord } from "@/lib/data/products";
import { useQuickViewStore } from "@/store/quick-view-store";
import { Price } from "@/components/ui/price";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { HoverFillLayer, useHoverFill } from "@/components/ui/hover-fill";
import { cn } from "@/lib/utils";

const UNDO_WINDOW_MS = 6000;

function lineTotal(item: CartItem): PriceRecord {
  return Object.fromEntries(
    Object.entries(item.price).map(([code, value]) => [code, value * item.quantity])
  ) as PriceRecord;
}

function CartLine({
  item,
  highlighted,
  onRemove,
  onNavigate,
}: {
  item: CartItem;
  highlighted: boolean;
  onRemove: () => void;
  onNavigate: () => void;
}) {
  const setQuantity = useCartStore((s) => s.setQuantity);
  const onSale = Boolean(item.compareAtPrice);

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 40, transition: { duration: 0.2 } }}
      transition={{ type: "spring", stiffness: 380, damping: 34 }}
      className="relative"
    >
      <AnimatePresence>
        {highlighted && (
          <motion.span
            aria-hidden
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 2.4, ease: "easeOut", delay: 0.4 }}
            className="pointer-events-none absolute -inset-x-3 inset-y-0 rounded-xl bg-secondary/15"
          />
        )}
      </AnimatePresence>

      <div className="relative flex gap-4 py-5">
        <Link
          href={`/product/${item.slug}`}
          onClick={onNavigate}
          className="relative size-22 shrink-0 overflow-hidden rounded-lg bg-muted"
        >
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="88px"
            className="object-cover object-top"
          />
        </Link>

        <div className="flex min-w-0 flex-1 gap-3">
          <div className="flex min-w-0 flex-1 flex-col">
            {item.category && (
              <p className="text-[10px] font-bold tracking-[0.12em] uppercase text-muted-foreground">
                {item.category}
              </p>
            )}
            <Link
              href={`/product/${item.slug}`}
              onClick={onNavigate}
              className="mt-0.5 block truncate text-sm font-bold text-foreground hover:text-secondary transition-colors"
            >
              {item.name}
            </Link>
            <div className="mt-1 space-y-0.5 text-xs text-muted-foreground">
              {item.color ? <p>Colour: {item.color}</p> : null}
              <p>Size: {item.size ?? "One size"}</p>
            </div>
            <p className="mt-1 flex flex-wrap items-baseline gap-x-2 text-xs">
              <span className={onSale ? "font-semibold text-[#b4432a]" : "text-muted-foreground"}>
                <Price prices={item.price} /> each
              </span>
              {item.compareAtPrice && (
                <span className="text-muted-foreground line-through">
                  <Price prices={item.compareAtPrice} />
                </span>
              )}
            </p>

            <button
              type="button"
              onClick={onRemove}
              aria-label={`Remove ${item.name} from cart`}
              className="mt-auto inline-flex items-center gap-1.5 self-start pt-3 text-xs font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-[#b4432a] hover:underline cursor-pointer"
            >
              <Trash2 className="size-3.5" />
              Remove
            </button>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-3">
            <p className="text-sm font-bold text-foreground">
              <Price prices={lineTotal(item)} />
            </p>
            <QuantityStepper
              size="sm"
              value={item.quantity}
              max={item.maxQuantity}
              onChange={(quantity) => setQuantity(item.key, quantity)}
              label={`Quantity of ${item.name}`}
            />
            {item.quantity >= item.maxQuantity && (
              <p className="max-w-28 text-right text-[11px] leading-snug text-muted-foreground">
                Maximum of {item.maxQuantity} per order.
              </p>
            )}
          </div>
        </div>
      </div>
    </motion.li>
  );
}

const MAX_RECOMMENDATIONS = 6;

function CartRecommendations({ items }: { items: CartItem[] }) {
  const openQuickView = useQuickViewStore((s) => s.open);
  const [[index, direction], setSlide] = React.useState<[number, number]>([0, 1]);

  const products = React.useMemo(() => {
    const inCart = new Set(items.map((item) => item.productId));
    const categories = new Set(items.map((item) => item.category));
    return PRODUCTS.filter((product) => !inCart.has(product.id))
      .sort(
        (a, b) => Number(categories.has(b.category)) - Number(categories.has(a.category))
      )
      .slice(0, MAX_RECOMMENDATIONS);
  }, [items]);

  if (products.length === 0) return null;

  const safeIndex = Math.min(index, products.length - 1);
  const product = products[safeIndex];
  const onSale = Boolean(product.compareAtPrice);

  const goTo = (next: number) => setSlide([next, next > safeIndex ? 1 : -1]);

  return (
    <section aria-labelledby="cart-recommendations-title" className="border-t border-border py-6">
      <div className="flex items-center justify-between gap-4">
        <h3 id="cart-recommendations-title" className="font-heading text-base">
          You may also like
        </h3>
        {products.length > 1 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goTo(safeIndex - 1)}
              disabled={safeIndex === 0}
              aria-label="Previous recommendation"
              className="flex size-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground disabled:pointer-events-none disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => goTo(safeIndex + 1)}
              disabled={safeIndex === products.length - 1}
              aria-label="Next recommendation"
              className="flex size-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground disabled:pointer-events-none disabled:opacity-40 cursor-pointer"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        )}
      </div>

      <div className="relative mt-4 overflow-hidden">
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          <motion.div
            key={product.id}
            custom={direction}
            initial={{ opacity: 0, x: direction * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -40 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-4"
          >
            <button
              type="button"
              onClick={() => openQuickView(product)}
              aria-label={`Quick view ${product.name}`}
              className="group relative size-28 shrink-0 overflow-hidden rounded-xl bg-muted shadow-sm ring-1 ring-border/60 sm:size-32 cursor-pointer"
            >
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="128px"
                className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </button>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-bold tracking-[0.12em] uppercase text-muted-foreground">
                {product.category}
              </p>
              <p className="mt-0.5 line-clamp-2 text-sm font-bold text-foreground sm:text-base">
                {product.name}
              </p>
              <p className="mt-1 flex flex-wrap items-baseline gap-x-2 text-sm">
                {product.sizes?.length ? (
                  <span className="text-xs text-muted-foreground">From</span>
                ) : null}
                <span className={onSale ? "font-semibold text-[#b4432a]" : "font-medium"}>
                  <Price prices={product.price} />
                </span>
                {product.compareAtPrice && (
                  <span className="text-xs text-muted-foreground line-through">
                    <Price prices={product.compareAtPrice} />
                  </span>
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => openQuickView(product)}
              aria-label={`View ${product.name}`}
              className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-bold text-primary-foreground transition-colors hover:bg-secondary hover:text-secondary-foreground cursor-pointer"
            >
              <Plus className="size-4" />
              View
            </button>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

export function CartDrawer() {
  const items = useCartStore((s) => s.items);
  const isOpen = useCartStore((s) => s.isOpen);
  const lastAddedKey = useCartStore((s) => s.lastAddedKey);
  const notice = useCartStore((s) => s.notice);
  const closeCart = useCartStore((s) => s.closeCart);
  const dismissNotice = useCartStore((s) => s.dismissNotice);
  const removeItem = useCartStore((s) => s.removeItem);
  const restoreItem = useCartStore((s) => s.restoreItem);
  const count = useCartStore(selectCartCount);
  const currency = useCurrencyStore((s) => s.currency);

  const [mounted, setMounted] = React.useState(false);
  const [removed, setRemoved] = React.useState<{ item: CartItem; index: number } | null>(null);
  const closeRef = React.useRef<HTMLButtonElement>(null);
  const undoTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const {
    ref: checkoutRef,
    hovered: checkoutHovered,
    fill: checkoutFill,
    onPointerEnter: onCheckoutEnter,
    onPointerLeave: onCheckoutLeave,
  } = useHoverFill<HTMLAnchorElement>();

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!isOpen && removed) setRemoved(null);

  React.useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [isOpen, closeCart]);

  React.useEffect(
    () => () => {
      if (undoTimer.current) clearTimeout(undoTimer.current);
    },
    []
  );

  const subtotal = React.useMemo(() => cartSubtotal(items), [items]);
  const code = mounted ? currency : "NGN";
  const threshold = FREE_SHIPPING_THRESHOLD[code];
  const progress = Math.min(1, subtotal[code] / threshold);
  const unlocked = subtotal[code] >= threshold;
  const remaining = React.useMemo(
    () =>
      Object.fromEntries(
        Object.entries(FREE_SHIPPING_THRESHOLD).map(([c, value]) => [
          c,
          Math.max(0, value - subtotal[c as keyof PriceRecord]),
        ])
      ) as PriceRecord,
    [subtotal]
  );

  const handleRemove = (item: CartItem) => {
    const index = items.findIndex((i) => i.key === item.key);
    removeItem(item.key);
    setRemoved({ item, index });
    if (undoTimer.current) clearTimeout(undoTimer.current);
    undoTimer.current = setTimeout(() => setRemoved(null), UNDO_WINDOW_MS);
  };

  const handleUndo = () => {
    if (!removed) return;
    restoreItem(removed.item, removed.index);
    setRemoved(null);
    if (undoTimer.current) clearTimeout(undoTimer.current);
  };

  if (!mounted) return null;

  const isEmpty = items.length === 0;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div key="cart-drawer" className="fixed inset-0 z-[105]">
          <motion.div
            aria-hidden
            onClick={closeCart}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 bg-black/55 backdrop-blur-sm"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-drawer-title"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 36 }}
            className="absolute inset-y-0 right-0 flex w-full max-w-xl flex-col overflow-hidden bg-background text-foreground shadow-2xl sm:rounded-l-3xl"
          >
            {/* Header */}
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-border px-5 sm:h-20 sm:px-8">
              <h2 id="cart-drawer-title" className="font-heading text-lg">
                Your Cart{" "}
                <span className="font-sans text-sm font-bold text-muted-foreground">
                  ({count} {count === 1 ? "item" : "items"})
                </span>
              </h2>
              <button
                ref={closeRef}
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="flex size-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-primary hover:text-primary-foreground cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Free shipping progress */}
            {!isEmpty && (
              <div className="shrink-0 border-b border-border bg-muted/50 px-5 py-4 sm:px-8">
                <p className="flex items-center gap-2 text-xs font-medium sm:text-sm">
                  <Truck className="size-4 shrink-0 text-secondary" />
                  {unlocked ? (
                    <span>
                      You&apos;ve unlocked <span className="font-bold">complimentary shipping</span>.
                    </span>
                  ) : (
                    <span>
                      You&apos;re <span className="font-bold"><Price prices={remaining} /></span> away
                      from complimentary shipping.
                    </span>
                  )}
                </p>
                <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-border">
                  <motion.div
                    initial={false}
                    animate={{ width: `${progress * 100}%` }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-secondary"
                  />
                </div>
              </div>
            )}

            {/* Notices */}
            <AnimatePresence>
              {notice && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="shrink-0 overflow-hidden"
                >
                  <div
                    role="status"
                    className="flex items-start gap-2.5 border-b border-border bg-secondary/15 px-5 py-3 text-xs sm:px-8"
                  >
                    <Info className="mt-0.5 size-3.5 shrink-0 text-secondary" />
                    <p className="flex-1">{notice}</p>
                    <button
                      type="button"
                      onClick={dismissNotice}
                      aria-label="Dismiss notice"
                      className="text-muted-foreground hover:text-foreground cursor-pointer"
                    >
                      <X className="size-3.5" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Body */}
            <div className="min-h-0 flex-1 overflow-y-auto px-5 sm:px-8">
              <AnimatePresence>
                {removed && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div
                      role="status"
                      className="mt-4 flex items-center justify-between gap-3 rounded-lg bg-muted px-4 py-3 text-xs"
                    >
                      <p className="min-w-0 truncate">
                        <span className="font-bold">{removed.item.name}</span> was removed.
                      </p>
                      <button
                        type="button"
                        onClick={handleUndo}
                        className="shrink-0 font-bold underline underline-offset-4 hover:text-secondary cursor-pointer"
                      >
                        Undo
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {isEmpty ? (
                <div className="flex flex-col items-center justify-center py-14 text-center">
                  <span className="flex size-16 items-center justify-center rounded-full bg-muted">
                    <ShoppingBag className="size-7 text-secondary" />
                  </span>
                  <p className="font-heading mt-5 text-xl">Your cart is empty</p>
                  <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                    Discover handcrafted pieces made for home and the diaspora.
                  </p>
                  <Link
                    href="/shop"
                    onClick={closeCart}
                    className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-primary px-7 text-sm font-bold text-primary-foreground transition-colors hover:bg-secondary hover:text-secondary-foreground"
                  >
                    Start shopping
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-border">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <CartLine
                        key={item.key}
                        item={item}
                        highlighted={item.key === lastAddedKey}
                        onRemove={() => handleRemove(item)}
                        onNavigate={closeCart}
                      />
                    ))}
                  </AnimatePresence>
                </ul>
              )}

              <CartRecommendations items={items} />
            </div>

            {/* Footer */}
            {!isEmpty && (
              <div className="shrink-0 border-t border-border px-5 pt-5 pb-6 sm:px-8">
                <div className="flex items-baseline justify-between">
                  <p className="text-sm font-bold">Subtotal</p>
                  <p className="text-lg font-bold">
                    <Price prices={subtotal} />
                  </p>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Shipping, taxes and promo codes are calculated at checkout.
                </p>

                <div className="mt-4 flex items-stretch gap-2">
                  <Link
                    ref={checkoutRef}
                    href="/checkout"
                    onClick={closeCart}
                    onPointerEnter={onCheckoutEnter}
                    onPointerLeave={onCheckoutLeave}
                    className={cn(
                      "relative isolate flex h-12 min-w-0 flex-1 items-center justify-center gap-2 overflow-hidden rounded-full bg-primary px-4 text-sm font-bold shadow-sm transition-colors duration-300",
                      checkoutHovered ? "text-secondary-foreground" : "text-primary-foreground"
                    )}
                  >
                    <HoverFillLayer
                      hovered={checkoutHovered}
                      fill={checkoutFill}
                      className="bg-secondary"
                    />
                    <Lock className="size-4" />
                    Secure checkout
                  </Link>

                  <Link
                    href="/cart"
                    onClick={closeCart}
                    className="inline-flex h-12 shrink-0 items-center justify-center rounded-full border border-primary px-5 text-sm font-bold text-foreground transition-colors hover:bg-primary hover:text-primary-foreground dark:border-secondary"
                  >
                    View cart
                  </Link>
                </div>

                <button
                  type="button"
                  onClick={closeCart}
                  className="mt-3 w-full text-center text-sm font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline cursor-pointer"
                >
                  Continue shopping
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
