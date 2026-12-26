import { create } from "zustand";
import { persist } from "zustand/middleware";

const MAX_RECENT = 12;

interface RecentlyViewedState {
  slugs: string[];
  record: (slug: string) => void;
}

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
  persist(
    (set) => ({
      slugs: [],
      record: (slug) =>
        set((state) =>
          state.slugs[0] === slug
            ? state
            : { slugs: [slug, ...state.slugs.filter((s) => s !== slug)].slice(0, MAX_RECENT) }
        ),
    }),
    { name: "origins-by-r-recently-viewed" }
  )
);
