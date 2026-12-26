"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Eye, Heart, ShoppingBag, Zap } from "lucide-react";
import { getProductImages, productNeedsVariantChoice, type Product, type ProductBadge } from "@/lib/data/products";
import { Price } from "@/components/ui/price";
import { ProductImageHover } from "@/components/product/product-image-hover";
import { useQuickViewStore } from "@/store/quick-view-store";
import { toCartItemInput, useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { useMounted } from "@/lib/use-mounted";

export const BADGE_STYLES: Record<ProductBadge, { label: string; className: string }> = {
  new: { label: "New", className: "bg-[#5f7a5a] text-white" },
  sale: { label: "Sale", className: "bg-[#b4432a] text-white" },
  "best-choice": { label: "Best Choice!", className: "bg-primary text-primary-foreground" },
};

function SellingFastStrip() {
  const items = Array.from({ length: 8 });
  return (
    <div className="pointer-events-none absolute inset-x-2 bottom-2 overflow-hidden rounded-md bg-background/95 py-1.5 shadow-sm">
      <motion.div
        className="flex w-max gap-4"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 10, ease: "linear", repeat: Infinity }}
      >
        {[...items, ...items].map((_, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-foreground"
          >
            <Zap className="size-3 fill-secondary text-secondary" />
            Selling Fast
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function ProductCard({
  product,
  onQuickView,
}: {
  product: Product;
  onQuickView?: (product: Product) => void;
}) {
  const onSale = Boolean(product.compareAtPrice);
  const openQuickView = useQuickViewStore((s) => s.open);
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const mounted = useMounted();
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const wishlisted = useWishlistStore((s) => s.productIds.includes(product.id)) && mounted;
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
    <div className="group block">
      <ProductImageHover
        images={getProductImages(product)}
        alt={product.name}
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
        className="aspect-[3/4] rounded-xl bg-muted"
        indicatorClassName={product.sellingFast ? "bottom-12" : undefined}
      >
        <Link
          href={`/product/${product.slug}`}
          aria-label={product.name}
          className="absolute inset-0"
        />

        {product.badges.length > 0 && (
          <div className="pointer-events-none absolute left-2.5 top-2.5 flex flex-col items-start gap-1.5">
            {product.badges.map((badge) => (
              <span
                key={badge}
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${BADGE_STYLES[badge].className}`}
              >
                {BADGE_STYLES[badge].label}
              </span>
            ))}
          </div>
        )}

        {/* Vertical Floating Action Bar on Hover */}
        <div
          className="absolute right-2.5 top-2.5 z-10 flex flex-col gap-1.5 rounded-full bg-background/95 p-1.5 shadow-md backdrop-blur-xs transition-all duration-300 opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:translate-x-0 group-focus-within:pointer-events-auto"
          aria-label={`Actions for ${product.name}`}
        >
          <button
            type="button"
            onClick={() => (onQuickView ? onQuickView(product) : openQuickView(product))}
            aria-label={`Quick view ${product.name}`}
            title="Quick view"
            className="flex size-8 items-center justify-center rounded-full text-foreground transition-colors hover:bg-primary hover:text-primary-foreground cursor-pointer"
          >
            <Eye className="size-4" />
          </button>

          <button
            type="button"
            onClick={handleAddToCart}
            aria-label={needsChoice ? `Choose options for ${product.name}` : `Add ${product.name} to cart`}
            title={needsChoice ? "Choose options" : "Add to cart"}
            className="flex size-8 items-center justify-center rounded-full text-foreground transition-colors hover:bg-primary hover:text-primary-foreground cursor-pointer"
          >
            <ShoppingBag className="size-4" />
          </button>

          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={
              wishlisted
                ? `Remove ${product.name} from wishlist`
                : `Add ${product.name} to wishlist`
            }
            aria-pressed={wishlisted}
            title={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            className={`flex size-8 items-center justify-center rounded-full transition-colors cursor-pointer ${
              wishlisted
                ? "bg-primary text-secondary"
                : "text-foreground hover:bg-primary hover:text-primary-foreground"
            }`}
          >
            <Heart className={`size-4 ${wishlisted ? "fill-current" : ""}`} />
          </button>
        </div>

        {product.sellingFast && <SellingFastStrip />}
      </ProductImageHover>

      <Link href={`/product/${product.slug}`} className="mt-4 block space-y-1.5">
        <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-muted-foreground">
          {product.category}
        </p>
        <h3 className="text-sm font-bold text-foreground transition-colors group-hover:text-secondary sm:text-base">
          {product.name}
        </h3>
        <p className="flex items-baseline gap-2 text-sm">
          <span className={onSale ? "font-semibold text-[#b4432a]" : "font-medium text-foreground"}>
            <Price prices={product.price} />
          </span>
          {product.compareAtPrice && (
            <span className="text-muted-foreground line-through">
              <Price prices={product.compareAtPrice} />
            </span>
          )}
        </p>
      </Link>
    </div>
  );
}
