"use client";

import * as React from "react";
import { getProductsBySlugs } from "@/lib/data/products";
import { ProductCard } from "@/components/product/product-card";
import { useRecentlyViewedStore } from "@/store/recently-viewed-store";
import { useMounted } from "@/lib/use-mounted";

const MAX_SHOWN = 4;

export function RecentlyViewed({ currentSlug }: { currentSlug: string }) {
  const mounted = useMounted();
  const record = useRecentlyViewedStore((s) => s.record);
  const slugs = useRecentlyViewedStore((s) => s.slugs);

  React.useEffect(() => {
    record(currentSlug);
  }, [currentSlug, record]);

  if (!mounted) return null;

  const products = getProductsBySlugs(slugs.filter((slug) => slug !== currentSlug)).slice(
    0,
    MAX_SHOWN
  );

  if (products.length === 0) return null;

  return (
    <section aria-labelledby="recently-viewed-title" className="border-t border-border py-14 lg:py-20">
      <h2 id="recently-viewed-title" className="font-heading text-2xl sm:text-3xl">
        Recently Viewed
      </h2>
      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
