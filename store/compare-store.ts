import { create } from "zustand";
import { persist } from "zustand/middleware";

export const MAX_COMPARE = 5;

interface CompareState {
  productIds: string[];
  toggle: (productId: string) => void;
  remove: (productId: string) => void;
  clear: () => void;
  setIds: (productIds: string[]) => void;
}

function uniqueIds(ids: string[]) {
  return [...new Set(ids.filter(Boolean))].slice(0, MAX_COMPARE);
}

export const useCompareStore = create<CompareState>()(
  persist(
    (set) => ({
      productIds: [],
      toggle: (productId) =>
        set((state) => {
          if (state.productIds.includes(productId)) {
            return { productIds: state.productIds.filter((id) => id !== productId) };
          }
          if (state.productIds.length >= MAX_COMPARE) return state;
          return { productIds: [...state.productIds, productId] };
        }),
      remove: (productId) =>
        set((state) => ({
          productIds: state.productIds.filter((id) => id !== productId),
        })),
      clear: () => set({ productIds: [] }),
      setIds: (productIds) => set({ productIds: uniqueIds(productIds) }),
    }),
    { name: "origins-by-r-compare" }
  )
);
