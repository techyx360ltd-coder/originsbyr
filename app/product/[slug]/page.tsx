import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { PRODUCTS, getProductBySlug, getRelatedProducts } from "@/lib/data/products";
import {
  getProductContent,
  getProductReviews,
  summarizeReviews,
} from "@/lib/data/product-content";
import { Breadcrumbs } from "@/components/layout/page-header";
import { ProductCard } from "@/components/product/product-card";
import { ProductGallery } from "@/components/product/detail/product-gallery";
import { ProductInfo } from "@/components/product/detail/product-info";
import { ProductReviews } from "@/components/product/detail/product-reviews";
import { RecentlyViewed } from "@/components/product/detail/recently-viewed";

type ProductPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product not found | Origins by R" };

  return {
    title: `${product.name} | Origins by R`,
    description: product.description,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: product.name,
      description: product.description,
      images: [{ url: product.image, alt: product.name }],
    },
  };
}

function ProductPageFallback() {
  return (
    <div aria-hidden className="animate-pulse">
      <div className="h-4 w-56 rounded-full bg-muted" />
      <div className="mt-6 grid gap-10 pb-14 lg:mt-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-start lg:gap-14 lg:pb-20">
        <div className="aspect-[3/4] rounded-xl bg-muted" />
        <div>
          <div className="h-3 w-20 rounded-full bg-muted" />
          <div className="mt-3 h-10 w-4/5 rounded-full bg-muted" />
          <div className="mt-5 h-8 w-32 rounded-full bg-muted" />
          <div className="mt-6 h-20 rounded-xl bg-muted" />
          <div className="mt-7 h-12 rounded-full bg-muted" />
        </div>
      </div>
    </div>
  );
}

async function ProductDetails({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const content = getProductContent(product);
  const reviews = getProductReviews(product);
  const reviewSummary = summarizeReviews(reviews);
  const related = getRelatedProducts(product, 5);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: [product.image, ...(product.gallery ?? [])],
    sku: product.id,
    category: product.category,
    brand: { "@type": "Brand", name: "Origins by R" },
    offers: {
      "@type": "Offer",
      price: product.price.NGN,
      priceCurrency: "NGN",
      availability:
        product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
    ...(reviewSummary.count > 0 && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: reviewSummary.average,
        reviewCount: reviewSummary.count,
      },
    }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/shop" },
          { label: product.category, href: `/shop?category=${encodeURIComponent(product.category)}` },
          { label: product.name },
        ]}
      />

      <div className="mt-6 grid gap-10 pb-14 lg:mt-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-start lg:gap-14 lg:pb-20">
        <ProductGallery product={product} />
        <ProductInfo product={product} content={content} reviewSummary={reviewSummary} />
      </div>

      <ProductReviews
        productName={product.name}
        sizes={product.sizes}
        reviews={reviews}
        summary={reviewSummary}
      />

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="border-t border-border py-14 lg:py-20">
          <h2 id="related-title" className="font-heading text-2xl sm:text-3xl">
            You May Also Like
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-5">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      <RecentlyViewed currentSlug={product.slug} />
    </>
  );
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-6 sm:px-6 lg:px-8 lg:pt-10">
      <Suspense fallback={<ProductPageFallback />}>
        <ProductDetails params={params} />
      </Suspense>
    </div>
  );
}
