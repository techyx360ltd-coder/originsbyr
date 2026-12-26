import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { ShopCatalog } from "@/components/shop/shop-catalog";
import { TrustMarquee } from "@/components/shop/trust-marquee";
import { PRODUCTS } from "@/lib/data/products";
import { parseShopSearch } from "@/lib/data/shop-taxonomy";

export const metadata: Metadata = {
  title: "Shop | Origins by R",
  description:
    "Explore ready-to-wear African heritage fashion and accessories from Origins by R.",
};

type ShopPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

async function ShopCatalogFromQuery({ searchParams }: ShopPageProps) {
  const params = await searchParams;
  const initialSearch = parseShopSearch(params);
  return (
    <ShopCatalog
      products={PRODUCTS}
      initialSearch={initialSearch}
      initialSort={initialSearch.sort === "newest" ? "newest" : "best-selling"}
    />
  );
}

export default function ShopPage({ searchParams }: ShopPageProps) {
  return (
    <main className="flex-1">
      <PageHeader
        title="Shop"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Shop" }]}
      />
      <Suspense fallback={<ShopCatalog products={PRODUCTS} />}>
        <ShopCatalogFromQuery searchParams={searchParams} />
      </Suspense>
      <TrustMarquee />
    </main>
  );
}
