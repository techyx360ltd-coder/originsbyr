"use client";

import Link from "next/link";
import { ArrowRight, Heart, ShoppingBag, Trash2 } from "lucide-react";
import { getProductImages, getProductsByIds, productNeedsVariantChoice, type Product } from "@/lib/data/products";
import { ProductImageHover } from "@/components/product/product-image-hover";
import { Price } from "@/components/ui/price";
import { toCartItemInput, useCartStore } from "@/store/cart-store";
import { useQuickViewStore } from "@/store/quick-view-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { useMounted } from "@/lib/use-mounted";

function WishlistCard({ product }: { product: Product }) {
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const openQuickView = useQuickViewStore((s) => s.open);
  const needsChoice = productNeedsVariantChoice(product);

  const handleAddToCart = () => {
    if (needsChoice) {
      openQuickView(product);
      return;
    }
    addItem(toCartItemInput(product, null, product.colors?.[0]?.name ?? null), 1);
    openCart();
  };

  return (
    <li className="flex flex-col">
      <ProductImageHover
        images={getProductImages(product)}
        alt={product.name}
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
        className="aspect-[3/4] rounded-xl bg-muted"
      >
        <Link href={`/product/${product.slug}`} aria-label={product.name} className="absolute inset-0" />
      </ProductImageHover>

      <div className="mt-4 flex flex-1 flex-col">
        <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-muted-foreground">
          {product.category}
        </p>
        <Link
          href={`/product/${product.slug}`}
          className="mt-1.5 text-sm font-bold text-foreground transition-colors hover:text-secondary sm:text-base"
        >
          {product.name}
        </Link>
        <p className="mt-1.5 flex items-baseline gap-2 text-sm">
          <span
            className={
              product.compareAtPrice ? "font-semibold text-[#b4432a]" : "font-medium text-foreground"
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

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleAddToCart}
            className="inline-flex h-10 min-w-0 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-3 text-xs font-bold text-primary-foreground transition-colors hover:bg-secondary hover:text-secondary-foreground cursor-pointer sm:gap-2 sm:px-4 sm:text-sm"
          >
            <ShoppingBag className="size-4" />
            {needsChoice ? "Choose options" : "Add to cart"}
          </button>
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={`Remove ${product.name} from wishlist`}
            className="inline-flex size-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground cursor-pointer"
          >
            <Trash2 className="size-4" />
          </button>
        </div>
      </div>
    </li>
  );
}

export function WishlistView() {
  const mounted = useMounted();
  const productIds = useWishlistStore((s) => s.productIds);
  const products = getProductsByIds(productIds);

  if (!mounted) {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="h-6 w-48 animate-pulse rounded-full bg-muted" />
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="animate-pulse">
              <div className="aspect-[3/4] rounded-xl bg-muted" />
              <div className="mt-4 h-3 w-16 rounded-full bg-muted" />
              <div className="mt-3 h-4 w-3/4 rounded-full bg-muted" />
              <div className="mt-3 h-4 w-1/3 rounded-full bg-muted" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 pb-16 pr-14 sm:px-6 lg:px-8 lg:pb-24">
        <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card px-6 py-16 text-center">
          <span className="flex size-16 items-center justify-center rounded-full bg-muted">
            <Heart className="size-7 text-secondary" />
          </span>
          <h2 className="font-heading mt-5 text-2xl sm:text-3xl">Your wishlist is empty</h2>
          <p className="mt-2 max-w-md text-sm text-foreground/75 sm:text-base">
            Save the pieces you love, then come back to them whenever you are ready.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-bold text-primary-foreground transition-colors hover:bg-secondary hover:text-secondary-foreground"
          >
            Browse the shop
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <p className="text-base text-foreground/85">
          {products.length} {products.length === 1 ? "saved piece" : "saved pieces"}
        </p>
        <Link
          href="/shop"
          className="text-sm font-bold text-foreground transition-colors hover:text-secondary"
        >
          Continue shopping
        </Link>
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
        {products.map((product) => (
          <WishlistCard key={product.id} product={product} />
        ))}
      </ul>
    </div>
  );
}
