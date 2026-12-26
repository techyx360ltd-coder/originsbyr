import Link from "next/link";
import { Search } from "lucide-react";
import { ShopCatalog } from "@/components/shop/shop-catalog";
import { POPULAR_SEARCHES } from "@/lib/data/popular-searches";
import type { Product } from "@/lib/data/products";
import type { ShopSearchState } from "@/lib/data/shop-taxonomy";

export function SearchView({
  query,
  products,
  initialSearch,
}: {
  query: string;
  products: Product[];
  initialSearch: ShopSearchState;
}) {
  return (
    <div>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <form action="/search" role="search" className="max-w-2xl">
          <label htmlFor="search-page-query" className="sr-only">
            Search products
          </label>
          <div className="flex h-12 items-center gap-3 rounded-full border border-border bg-card px-4 focus-within:border-secondary">
            <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden />
            <input
              id="search-page-query"
              type="search"
              name="q"
              defaultValue={query}
              autoComplete="off"
              placeholder="Search attire, accessories, collections..."
              className="h-full min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              className="shrink-0 text-sm font-bold text-foreground transition-colors hover:text-secondary cursor-pointer"
            >
              Search
            </button>
          </div>
        </form>

        {query ? (
          <p className="mt-5 text-base text-foreground/85">
            {products.length === 0
              ? `No results for “${query}”`
              : `${products.length} ${products.length === 1 ? "result" : "results"} for “${query}”`}
          </p>
        ) : (
          <p className="mt-5 text-base text-foreground/85">
            Search for kaftans, native wear, accessories, and collections.
          </p>
        )}
      </div>

      {query && products.length > 0 ? (
        <div className="mt-6">
          <ShopCatalog
            products={products}
            initialSearch={initialSearch}
            initialSort={initialSearch.sort === "newest" ? "newest" : "best-selling"}
            preservedQuery={query}
          />
        </div>
      ) : (
        <div className="mx-auto w-full max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pb-24">
          {query && products.length === 0 && (
            <div className="rounded-2xl border border-border bg-card px-6 py-10 text-center">
              <p className="font-heading text-2xl">Nothing matched that search</p>
              <p className="mt-2 text-sm text-foreground/75">
                Try another word, or browse the full shop.
              </p>
              <Link
                href="/shop"
                className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-primary px-7 text-sm font-bold text-primary-foreground"
              >
                Shop all
              </Link>
            </div>
          )}

          <div className={query && products.length === 0 ? "mt-10" : ""}>
            <h2 className="font-heading text-2xl">Popular searches</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {POPULAR_SEARCHES.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
