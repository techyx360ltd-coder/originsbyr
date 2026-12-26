"use client";

import * as React from "react";
import type { Product } from "@/lib/data/products";
import { cartItemKey, toCartItemInput, useCartStore } from "@/store/cart-store";

export type AddToCartOutcome = "added" | "needs-size" | "needs-color" | "at-limit";

export function useProductPurchase(product: Product) {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const needsSize = Boolean(product.sizes?.length);
  const colors = product.colors ?? [];
  const needsColor = colors.length > 1;
  const { maxQuantity } = toCartItemInput(product, null, null);

  const [size, setSize] = React.useState<string | null>(null);
  const [color, setColor] = React.useState<string | null>(
    colors.length === 1 ? colors[0].name : null
  );
  const [sizeError, setSizeError] = React.useState(false);
  const [colorError, setColorError] = React.useState(false);
  const [quantity, setQuantity] = React.useState(1);

  const inCart = useCartStore(
    (s) =>
      s.items.find((item) => item.key === cartItemKey(product.id, size, color))?.quantity ?? 0
  );
  const available = Math.max(0, maxQuantity - inCart);
  const effectiveQuantity = Math.max(1, Math.min(quantity, available || 1));
  const choiceReady = (!needsSize || Boolean(size)) && (!needsColor || Boolean(color));
  const atLimit = choiceReady && available === 0;

  const selectSize = (value: string) => {
    setSize(value);
    setSizeError(false);
  };

  const selectColor = (value: string) => {
    setColor(value);
    setColorError(false);
  };

  const addToCart = (): AddToCartOutcome => {
    if (needsColor && !color) {
      setColorError(true);
      return "needs-color";
    }
    if (needsSize && !size) {
      setSizeError(true);
      return "needs-size";
    }
    if (atLimit) return "at-limit";
    const result = addItem(toCartItemInput(product, size, color), effectiveQuantity);
    if (result.added === 0) return "at-limit";
    openCart();
    return "added";
  };

  return {
    needsSize,
    needsColor,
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
    openCart,
  };
}
