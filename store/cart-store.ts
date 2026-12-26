import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Price, Product } from "@/lib/data/products";
import { MAX_PER_LINE } from "@/lib/data/commerce";

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  category: string;
  image: string;
  size: string | null;
  color: string | null;
  price: Price;
  compareAtPrice?: Price;
  maxQuantity: number;
  quantity: number;
}

export type CartItemInput = Omit<CartItem, "key" | "quantity">;

export interface AddToCartResult {
  added: number;
  quantity: number;
  capped: boolean;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  lastAddedKey: string | null;
  notice: string | null;
  addItem: (input: CartItemInput, quantity: number) => AddToCartResult;
  setQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  restoreItem: (item: CartItem, index: number) => void;
  clear: () => void;
  openCart: () => void;
  closeCart: () => void;
  dismissNotice: () => void;
}

export const cartItemKey = (
  productId: string,
  size: string | null,
  color: string | null = null
) => `${productId}:${size ?? "one-size"}:${color ?? "default"}`;

export function cartVariantLabel(item: Pick<CartItem, "size" | "color">) {
  const size = item.size ? `Size ${item.size}` : "One size";
  return item.color ? `${item.color} · ${size}` : size;
}

export function toCartItemInput(
  product: Product,
  size: string | null,
  color: string | null = null
): CartItemInput {
  return {
    productId: product.id,
    slug: product.slug,
    name: product.name,
    category: product.category,
    image: product.image,
    size,
    color,
    price: product.price,
    compareAtPrice: product.compareAtPrice,
    maxQuantity: Math.max(1, Math.min(product.stock, MAX_PER_LINE)),
  };
}

export function cartSubtotal(items: CartItem[]): Price {
  return items.reduce<Price>(
    (total, item) => {
      for (const code of Object.keys(total) as (keyof Price)[]) {
        total[code] += item.price[code] * item.quantity;
      }
      return total;
    },
    { NGN: 0, USD: 0, GBP: 0, EUR: 0, CAD: 0 }
  );
}

function normalizeCartItem(item: Partial<CartItem>): CartItem {
  const size = item.size ?? null;
  const color = item.color ?? null;
  const productId = item.productId ?? "";
  return {
    category: "",
    maxQuantity: MAX_PER_LINE,
    quantity: 1,
    slug: "",
    name: "",
    image: "",
    price: { NGN: 0, USD: 0, GBP: 0, EUR: 0, CAD: 0 },
    ...item,
    productId,
    size,
    color,
    key: cartItemKey(productId, size, color),
  };
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      lastAddedKey: null,
      notice: null,

      addItem: (input, quantity) => {
        const key = cartItemKey(input.productId, input.size, input.color);
        const existing = get().items.find((item) => item.key === key);
        const current = existing?.quantity ?? 0;
        const requested = Math.max(1, quantity);
        const added = Math.min(requested, Math.max(0, input.maxQuantity - current));
        const capped = added < requested;

        if (added > 0) {
          set((state) => ({
            items: existing
              ? [
                  { ...existing, ...input, quantity: current + added },
                  ...state.items.filter((item) => item.key !== key),
                ]
              : [{ ...input, key, quantity: added }, ...state.items],
            lastAddedKey: key,
          }));
        }

        set({
          notice: !capped
            ? null
            : added === 0
              ? `You already have the maximum of ${input.maxQuantity} for ${input.name} in your cart.`
              : `We added ${added}. ${input.name} is limited to ${input.maxQuantity} per order.`,
        });

        return { added, quantity: current + added, capped };
      },

      setQuantity: (key, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.key === key
              ? { ...item, quantity: Math.max(1, Math.min(item.maxQuantity, quantity)) }
              : item
          ),
        })),

      removeItem: (key) =>
        set((state) => ({
          items: state.items.filter((item) => item.key !== key),
          lastAddedKey: state.lastAddedKey === key ? null : state.lastAddedKey,
        })),

      restoreItem: (item, index) =>
        set((state) => {
          if (state.items.some((existing) => existing.key === item.key)) return state;
          const items = [...state.items];
          items.splice(Math.min(index, items.length), 0, item);
          return { items };
        }),

      clear: () => set({ items: [], lastAddedKey: null }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false, notice: null, lastAddedKey: null }),
      dismissNotice: () => set({ notice: null }),
    }),
    {
      name: "origins-by-r-cart",
      version: 2,
      partialize: (state) => ({ items: state.items }),
      migrate: (persisted) => {
        const legacy = (persisted as { items?: Partial<CartItem>[] } | undefined)?.items ?? [];
        return { items: legacy.map(normalizeCartItem) };
      },
      merge: (persisted, current) => {
        const stored = persisted as { items?: Partial<CartItem>[] } | undefined;
        return {
          ...current,
          items: (stored?.items ?? current.items).map(normalizeCartItem),
        };
      },
    }
  )
);

export const selectCartCount = (state: CartState) =>
  state.items.reduce((total, item) => total + item.quantity, 0);
