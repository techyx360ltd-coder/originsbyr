import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { TryOnView } from "@/components/try-on/try-on-view";
import { PRODUCTS, getProductBySlug } from "@/lib/data/products";
import { readTryOnSlug } from "@/lib/data/try-on";

export const metadata: Metadata = {
  title: "Try On | Origins by R",
  description:
    "Preview Origins by R pieces beside your photo, then choose a size and add them to your cart.",
};

type TryOnPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

async function TryOnFromQuery({ searchParams }: TryOnPageProps) {
  const params = await searchParams;
  const slug = readTryOnSlug(params.product);
  const product = slug ? getProductBySlug(slug) : undefined;

  return (
    <TryOnView
      products={PRODUCTS}
      initialSlug={product?.slug ?? PRODUCTS[0]?.slug ?? ""}
      missingProduct={Boolean(slug) && !product}
    />
  );
}

export default function TryOnPage({ searchParams }: TryOnPageProps) {
  return (
    <main className="flex-1">
      <PageHeader
        title="Try On"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Try On" }]}
      />
      <Suspense
        fallback={
          <TryOnView
            products={PRODUCTS}
            initialSlug={PRODUCTS[0]?.slug ?? ""}
            missingProduct={false}
          />
        }
      >
        <TryOnFromQuery searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
