"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShoppingBag, X } from "lucide-react";
import {
  getProductsByIds,
  productNeedsVariantChoice,
  type Product,
} from "@/lib/data/products";
import { getProductContent } from "@/lib/data/product-content";
import { Price } from "@/components/ui/price";
import { toCartItemInput, useCartStore } from "@/store/cart-store";
import { useCompareStore } from "@/store/compare-store";
import { useQuickViewStore } from "@/store/quick-view-store";
import { useMounted } from "@/lib/use-mounted";
import { cn } from "@/lib/utils";

function availability(product: Product) {
  if (product.stock <= 0) return "Out of stock";
  if (product.sellingFast || product.stock <= 5) return "Selling fast";
  return "In stock";
}

function CompareActions({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const openQuickView = useQuickViewStore((s) => s.open);
  const needsChoice = productNeedsVariantChoice(product);

  const handleAdd = () => {
    if (needsChoice) {
      openQuickView(product);
      return;
    }
    addItem(toCartItemInput(product, null, product.colors?.[0]?.name ?? null), 1);
    openCart();
  };

  return (
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={handleAdd}
        disabled={product.stock <= 0}
        className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-primary px-4 text-xs font-bold text-primary-foreground transition-colors hover:bg-secondary hover:text-secondary-foreground disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer sm:text-sm"
      >
        <ShoppingBag className="size-4" />
        {needsChoice ? "Choose options" : "Add to cart"}
      </button>
      <Link
        href={`/product/${product.slug}`}
        className="inline-flex h-10 items-center justify-center rounded-full border border-border px-4 text-xs font-bold text-foreground transition-colors hover:border-primary hover:text-secondary sm:text-sm"
      >
        View piece
      </Link>
    </div>
  );
}

const ROWS: { label: string; render: (product: Product) => ReactNode }[] = [
  {
    label: "Price",
    render: (product) => (
      <div className="flex flex-wrap items-baseline gap-2">
        <span className={cn("font-bold", product.compareAtPrice && "text-[#b4432a]")}>
          <Price prices={product.price} />
        </span>
        {product.compareAtPrice && (
          <span className="text-muted-foreground line-through">
            <Price prices={product.compareAtPrice} />
          </span>
        )}
      </div>
    ),
  },
  {
    label: "Category",
    render: (product) => product.category,
  },
  {
    label: "Colours",
    render: (product) =>
      product.colors?.length ? (
        <ul className="flex flex-wrap gap-2">
          {product.colors.map((color) => (
            <li key={color.name} className="inline-flex items-center gap-1.5">
              <span
                className="size-3.5 rounded-full border border-border"
                style={{ backgroundColor: color.hex }}
                aria-hidden
              />
              {color.name}
            </li>
          ))}
        </ul>
      ) : (
        "—"
      ),
  },
  {
    label: "Sizes",
    render: (product) => (product.sizes?.length ? product.sizes.join(", ") : "One size"),
  },
  {
    label: "Availability",
    render: (product) => availability(product),
  },
  {
    label: "Materials",
    render: (product) => getProductContent(product).materials,
  },
  {
    label: "Fit",
    render: (product) => getProductContent(product).fit ?? "One size",
  },
  {
    label: "Details",
    render: (product) => product.description,
  },
];

export function CompareView() {
  const mounted = useMounted();
  const storedIds = useCompareStore((s) => s.productIds);
  const remove = useCompareStore((s) => s.remove);
  const clear = useCompareStore((s) => s.clear);
  const products = getProductsByIds(storedIds);

  if (!mounted) {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="h-72 animate-pulse rounded-2xl bg-muted" />
      </div>
    );
  }

  if (products.length < 2) {
    return (
      <div className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card px-6 py-16 text-center">
          <h2 className="font-heading text-2xl sm:text-3xl">
            {products.length === 1 ? "Add one more piece" : "Nothing to compare yet"}
          </h2>
          <p className="mt-2 max-w-md text-sm text-foreground/75 sm:text-base">
            {products.length === 1
              ? `${products[0].name} is ready. Choose at least one more piece from the shop.`
              : "Turn on Compare in the shop, choose two to five pieces, then open this page."}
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
          Comparing {products.length} pieces
        </p>
        <div className="flex items-center gap-4">
          <Link href="/shop" className="text-sm font-bold text-foreground hover:text-secondary">
            Back to shop
          </Link>
          <button
            type="button"
            onClick={clear}
            className="text-sm font-bold text-foreground underline underline-offset-4 hover:text-secondary cursor-pointer"
          >
            Clear compare
          </button>
        </div>
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-max min-w-full border-separate border-spacing-0 text-left text-sm">
          <caption className="sr-only">Side by side comparison of selected pieces</caption>
          <thead>
            <tr>
              <th scope="col" className="sticky left-0 z-20 w-28 min-w-28 border-b border-r border-border bg-card px-4 py-4 text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground sm:w-36 sm:min-w-36">
                Piece
              </th>
              {products.map((product) => (
                <th key={product.id} scope="col" className="w-56 border-b border-border px-4 py-4 align-top font-normal">
                  <div className="relative">
                    <Link href={`/product/${product.slug}`} className="block">
                      <span className="relative block aspect-square w-40 overflow-hidden rounded-xl bg-muted">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="160px"
                          className="object-cover object-top"
                        />
                      </span>
                      <span className="mt-3 block text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                        {product.category}
                      </span>
                      <span className="mt-1 block text-sm font-bold text-foreground hover:text-secondary">
                        {product.name}
                      </span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => remove(product.id)}
                      aria-label={`Remove ${product.name} from compare`}
                      className="absolute right-1 top-1 inline-flex size-8 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm hover:bg-primary hover:text-primary-foreground cursor-pointer"
                    >
                      <X className="size-4" />
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.label}>
                <th
                  scope="row"
                  className="sticky left-0 z-20 w-28 min-w-28 border-b border-r border-border bg-card px-4 py-4 align-top text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground sm:w-36 sm:min-w-36"
                >
                  {row.label}
                </th>
                {products.map((product) => (
                  <td key={product.id} className="w-56 border-b border-border px-4 py-4 align-top leading-relaxed text-foreground/85">
                    {row.render(product)}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <th
                scope="row"
                className="sticky left-0 z-20 w-28 min-w-28 border-r border-border bg-card px-4 py-4 align-top text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground sm:w-36 sm:min-w-36"
              >
                Shop
              </th>
              {products.map((product) => (
                <td key={product.id} className="w-56 px-4 py-4 align-top">
                  <CompareActions product={product} />
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
