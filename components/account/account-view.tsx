"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Heart, MapPin, Package, ShoppingBag } from "lucide-react";
import { useAccountStore } from "@/store/account-store";
import { useCartStore, selectCartCount } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { useMounted } from "@/lib/use-mounted";
import { cn } from "@/lib/utils";

type AccountSection = "overview" | "wishlist" | "cart" | "orders" | "addresses";

const SECTIONS: {
  id: Exclude<AccountSection, "overview">;
  label: string;
  icon: typeof Heart;
}[] = [
  { id: "wishlist", label: "Wishlist", icon: Heart },
  { id: "cart", label: "Cart", icon: ShoppingBag },
  { id: "orders", label: "Orders", icon: Package },
  { id: "addresses", label: "Addresses", icon: MapPin },
];

export function AccountView() {
  const mounted = useMounted();
  const user = useAccountStore((s) => s.user);
  const openAccount = useAccountStore((s) => s.openAccount);
  const signOut = useAccountStore((s) => s.signOut);
  const wishlistCount = useWishlistStore((s) => s.productIds.length);
  const cartCount = useCartStore(selectCartCount);
  const [section, setSection] = React.useState<AccountSection>("overview");

  if (!mounted) {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 pb-16 pr-16 sm:px-6 sm:pr-16 lg:px-8 lg:pr-20 lg:pb-24">
        <div className="h-56 animate-pulse rounded-2xl bg-muted" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 pb-16 pr-16 sm:px-6 sm:pr-16 lg:px-8 lg:pr-20 lg:pb-24">
        <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card px-6 py-16 text-center">
          <h2 className="font-heading text-2xl sm:text-3xl">Sign in to see your account</h2>
          <p className="mt-2 max-w-md text-sm text-foreground/75 sm:text-base">
            Sign in or create an account to keep your details on this device.
          </p>
          <button
            type="button"
            onClick={openAccount}
            className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-primary px-7 text-sm font-bold text-primary-foreground cursor-pointer"
          >
            Sign in
          </button>
        </div>
      </div>
    );
  }

  const signedInAs = user.provider === "google" ? "Signed in with Google" : user.email;
  const counts = {
    wishlist: `${wishlistCount} ${wishlistCount === 1 ? "saved piece" : "saved pieces"}`,
    cart: `${cartCount} ${cartCount === 1 ? "item" : "items"}`,
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-16 pr-16 sm:px-6 sm:pr-16 lg:px-8 lg:pr-20 lg:pb-24">
      <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:items-start">
        <aside className="rounded-2xl border border-border bg-card p-3 lg:sticky lg:top-28">
          <button
            type="button"
            onClick={() => setSection("overview")}
            className={cn(
              "flex w-full items-center rounded-xl px-3 py-3 text-left text-sm font-bold transition-colors cursor-pointer",
              section === "overview" ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
            )}
          >
            Account
          </button>
          <nav aria-label="Account sections" className="mt-1 flex flex-col gap-1">
            {SECTIONS.map((item) => {
              const Icon = item.icon;
              const active = section === item.id;
              const detail =
                item.id === "wishlist" ? counts.wishlist : item.id === "cart" ? counts.cart : null;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors cursor-pointer",
                    active ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
                  )}
                >
                  <Icon className={cn("size-4 shrink-0", active ? "text-secondary" : "text-secondary")} />
                  <span className="min-w-0">
                    <span className="block text-sm font-bold">{item.label}</span>
                    {detail && (
                      <span className={cn("block text-xs", active ? "text-primary-foreground/75" : "text-muted-foreground")}>
                        {detail}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </nav>
          <button
            type="button"
            onClick={signOut}
            className="mt-2 flex w-full items-center rounded-xl px-3 py-3 text-left text-sm font-bold text-foreground transition-colors hover:bg-muted cursor-pointer"
          >
            Sign out
          </button>
        </aside>

        <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          {section === "overview" && (
            <>
              <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-muted-foreground">
                Signed in
              </p>
              <h2 className="font-heading mt-2 text-3xl">{user.name}</h2>
              <p className="mt-2 text-sm text-foreground/80">{signedInAs}</p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-foreground/75">
                Your account is kept on this device. You can still check out as a guest, or come
                back here to open your wishlist and cart.
              </p>
              <Link
                href="/shop"
                className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-bold text-primary-foreground"
              >
                Continue shopping
                <ArrowRight className="size-4" />
              </Link>
            </>
          )}

          {section === "wishlist" && (
            <>
              <h2 className="font-heading text-3xl">Wishlist</h2>
              <p className="mt-3 text-sm leading-relaxed text-foreground/75">
                {wishlistCount === 0
                  ? "You have not saved any pieces yet."
                  : `You have ${counts.wishlist} on your wishlist.`}
              </p>
              <Link
                href="/account/wishlist"
                className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-bold text-primary-foreground"
              >
                Open wishlist
                <ArrowRight className="size-4" />
              </Link>
            </>
          )}

          {section === "cart" && (
            <>
              <h2 className="font-heading text-3xl">Cart</h2>
              <p className="mt-3 text-sm leading-relaxed text-foreground/75">
                {cartCount === 0 ? "Your cart is empty." : `You have ${counts.cart} in your cart.`}
              </p>
              <Link
                href="/cart"
                className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-bold text-primary-foreground"
              >
                Open cart
                <ArrowRight className="size-4" />
              </Link>
            </>
          )}

          {section === "orders" && (
            <>
              <h2 className="font-heading text-3xl">Orders</h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-foreground/75">
                Place an order at checkout. The confirmation and receipt use the email entered for
                that order.
              </p>
              <Link
                href="/shop"
                className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-bold text-primary-foreground"
              >
                Continue shopping
                <ArrowRight className="size-4" />
              </Link>
            </>
          )}

          {section === "addresses" && (
            <>
              <h2 className="font-heading text-3xl">Addresses</h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-foreground/75">
                Delivery details are entered at checkout. Pickup is available at Origins by R
                Atelier in Lekki.
              </p>
              <Link
                href="/checkout"
                className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-bold text-primary-foreground"
              >
                Go to checkout
                <ArrowRight className="size-4" />
              </Link>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
