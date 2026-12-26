"use client";

import * as React from "react";
import type { Product } from "@/lib/data/products";
import { cartItemKey, toCartItemInput, useCartStore } from "@/store/cart-store";

export type AddToCartOutcome = "added" | "needs-size" | "at-limit";

export function useProductPurchase(product: Product) {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const needsSize = Boolean(product.sizes?.length);
  const { maxQuantity } = toCartItemInput(product, null);

  const [size, setSize] = React.useState<string | null>(null);
  const [sizeError, setSizeError] = React.useState(false);
  const [quantity, setQuantity] = React.useState(1);

  const inCart = useCartStore(
    (s) => s.items.find((item) => item.key === cartItemKey(product.id, size))?.quantity ?? 0
  );
  const available = Math.max(0, maxQuantity - inCart);
  const effectiveQuantity = Math.max(1, Math.min(quantity, available || 1));
  const atLimit = (!needsSize || Boolean(size)) && available === 0;

  const selectSize = (value: string) => {
    setSize(value);
    setSizeError(false);
  };

  const addToCart = (): AddToCartOutcome => {
    if (needsSize && !size) {
      setSizeError(true);
      return "needs-size";
    }
    if (atLimit) return "at-limit";
    const result = addItem(toCartItemInput(product, size), effectiveQuantity);
    if (result.added === 0) return "at-limit";
    openCart();
    return "added";
  };

  return {
    needsSize,
    size,
    selectSize,
    sizeError,
    quantity: effectiveQuantity,
    setQuantity,
    available,
    inCart,
    atLimit,
    addToCart,
    openCart,
  };
}
