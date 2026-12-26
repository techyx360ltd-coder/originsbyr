"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Lock, ShoppingBag, Trash2 } from "lucide-react";
import {
  cartSubtotal,
  selectCartCount,
  useCartStore,
} from "@/store/cart-store";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/data/commerce";
import { Price } from "@/components/ui/price";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { useMounted } from "@/lib/use-mounted";

export function CartView() {
  const mounted = useMounted();
  const items = useCartStore((s) => s.items);
  const setQuantity = useCartStore((s) => s.setQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const count = useCartStore(selectCartCount);
  const subtotal = cartSubtotal(items);

  if (!mounted) {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="h-40 animate-pulse rounded-2xl bg-muted" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 pb-16 pr-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card px-6 py-16 text-center">
          <span className="flex size-16 items-center justify-center rounded-full bg-muted">
            <ShoppingBag className="size-7 text-secondary" />
          </span>
          <h2 className="font-heading mt-5 text-2xl sm:text-3xl">Your cart is empty</h2>
          <p className="mt-2 max-w-md text-sm text-foreground/75 sm:text-base">
            Add a piece you love, then return here to review it before checkout.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-bold text-primary-foreground"
          >
            Shop the collection
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 pb-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start lg:px-8 lg:pb-24">
      <section aria-label="Cart items" className="rounded-2xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <p className="text-sm font-bold">
            {count} {count === 1 ? "item" : "items"}
          </p>
          <Link href="/shop" className="text-sm font-bold text-foreground hover:text-secondary">
            Continue shopping
          </Link>
        </div>
        <ul className="divide-y divide-border px-5">
          {items.map((item) => (
            <li key={item.key} className="flex gap-4 py-5">
              <Link
                href={`/product/${item.slug}`}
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
              <div className="flex min-w-0 flex-1 flex-col">
                <p className="text-[10px] font-bold tracking-[0.12em] uppercase text-muted-foreground">
                  {item.category}
                </p>
                <Link
                  href={`/product/${item.slug}`}
                  className="mt-0.5 text-sm font-bold text-foreground hover:text-secondary"
                >
                  {item.name}
                </Link>
                <div className="mt-1 space-y-0.5 text-xs text-muted-foreground">
                  {item.color ? <p>Colour: {item.color}</p> : null}
                  <p>Size: {item.size ?? "One size"}</p>
                </div>
                <button
                  type="button"
                  onClick={() => removeItem(item.key)}
                  className="mt-3 inline-flex items-center gap-1.5 self-start text-xs font-bold text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  <Trash2 className="size-3.5" />
                  Remove
                </button>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-3">
                <p className="text-sm font-bold">
                  <Price
                    prices={
                      Object.fromEntries(
                        Object.entries(item.price).map(([code, value]) => [code, value * item.quantity])
                      ) as typeof item.price
                    }
                  />
                </p>
                <QuantityStepper
                  size="sm"
                  value={item.quantity}
                  max={item.maxQuantity}
                  onChange={(quantity) => setQuantity(item.key, quantity)}
                />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <aside className="rounded-2xl border border-border bg-card p-5 lg:sticky lg:top-28">
        <h2 className="font-heading text-2xl">Order summary</h2>
        <div className="mt-5 flex items-baseline justify-between">
          <p className="text-sm font-bold">Subtotal</p>
          <p className="text-lg font-bold">
            <Price prices={subtotal} />
          </p>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          Shipping is complimentary on orders over <Price prices={FREE_SHIPPING_THRESHOLD} />.
          Taxes and promo codes are calculated at checkout.
        </p>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          Want to understand more about how we ship and deliver? Read our{" "}
          <Link
            href="/shipping-and-returns"
            className="font-bold text-foreground underline-offset-4 hover:text-secondary hover:underline"
          >
            shipping and return
          </Link>{" "}
          terms.
        </p>
        <Link
          href="/checkout"
          className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-sm font-bold text-primary-foreground"
        >
          <Lock className="size-4" />
          Secure checkout
        </Link>
      </aside>
    </div>
  );
}
