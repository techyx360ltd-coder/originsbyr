import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { SearchView } from "@/components/search/search-view";
import { TrustMarquee } from "@/components/shop/trust-marquee";
import { PRODUCTS } from "@/lib/data/products";
import { readSearchQuery, searchProducts } from "@/lib/data/search";
import { parseShopSearch } from "@/lib/data/shop-taxonomy";

export const metadata: Metadata = {
  title: "Search | Origins by R",
  description: "Search Origins by R kaftans, native wear, and accessories.",
};

type SearchPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

async function SearchResults({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const query = readSearchQuery(params.q);
  const products = query ? searchProducts(PRODUCTS, query) : [];
  return (
    <SearchView
      query={query}
      products={products}
      initialSearch={parseShopSearch(params)}
    />
  );
}

export default function SearchPage({ searchParams }: SearchPageProps) {
  return (
    <main className="flex-1">
      <PageHeader
        title="Search"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Search" }]}
      />
      <Suspense
        fallback={
          <SearchView query="" products={[]} initialSearch={{ collections: [], accessories: [], categories: [] }} />
        }
      >
        <SearchResults searchParams={searchParams} />
      </Suspense>
      <TrustMarquee />
    </main>
  );
}
