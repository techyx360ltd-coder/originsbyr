import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { Price } from "@/components/ui/price";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/data/commerce";
import {
  INTERNATIONAL_SHIPPING,
  LAGOS_SHIPPING,
  NIGERIA_SHIPPING,
  PICKUP_LOCATION,
} from "@/lib/data/checkout";
import { SHIPPING_RETURNS } from "@/lib/data/shipping-returns";

export const metadata: Metadata = {
  title: "Shipping and Returns | Origins by R",
  description:
    "Delivery times, shipping rates, pickup, and the 14-day return policy for Origins by R.",
};

export default function ShippingAndReturnsPage() {
  return (
    <main className="flex-1">
      <PageHeader
        title="Shipping and Returns"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Shipping and Returns" }]}
      />

      <div className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <p className="max-w-3xl font-heading text-2xl leading-snug text-foreground sm:text-3xl">
          {SHIPPING_RETURNS.lead}
        </p>

        <section className="mt-10 border-t border-border pt-8">
          <h2 className="font-heading text-2xl sm:text-3xl">Delivery times</h2>
          <ul className="mt-5 divide-y divide-border border-y border-border">
            {SHIPPING_RETURNS.delivery.map((item) => (
              <li key={item.label} className="flex flex-wrap items-baseline justify-between gap-2 py-4">
                <span className="text-sm font-bold sm:text-base">{item.label}</span>
                <span className="text-sm text-foreground/80">{item.value}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10 border-t border-border pt-8">
          <h2 className="font-heading text-2xl sm:text-3xl">Shipping rates</h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-foreground/85">
            Shipping is complimentary on orders over <Price prices={FREE_SHIPPING_THRESHOLD} />.
            Below that, the fee depends on where the order is going.
          </p>
          <ul className="mt-5 divide-y divide-border border-y border-border">
            <li className="flex flex-wrap items-baseline justify-between gap-2 py-4">
              <span className="text-sm font-bold sm:text-base">Lagos</span>
              <span className="text-sm text-foreground/80">
                <Price prices={LAGOS_SHIPPING} />
              </span>
            </li>
            <li className="flex flex-wrap items-baseline justify-between gap-2 py-4">
              <span className="text-sm font-bold sm:text-base">Rest of Nigeria</span>
              <span className="text-sm text-foreground/80">
                <Price prices={NIGERIA_SHIPPING} />
              </span>
            </li>
            <li className="flex flex-wrap items-baseline justify-between gap-2 py-4">
              <span className="text-sm font-bold sm:text-base">International</span>
              <span className="text-sm text-foreground/80">
                <Price prices={INTERNATIONAL_SHIPPING} />
              </span>
            </li>
            <li className="flex flex-wrap items-baseline justify-between gap-2 py-4">
              <span className="text-sm font-bold sm:text-base">Store pickup</span>
              <span className="text-sm text-foreground/80">Free</span>
            </li>
          </ul>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-foreground/75">
            Duties and import taxes may apply to international orders. These charges are set by
            local customs and are not included in the product price.
          </p>
        </section>

        <section className="mt-10 border-t border-border pt-8">
          <h2 className="font-heading text-2xl sm:text-3xl">Pickup</h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-foreground/85">
            Choose pickup at checkout. {PICKUP_LOCATION.name}, {PICKUP_LOCATION.line1},{" "}
            {PICKUP_LOCATION.line2}. {PICKUP_LOCATION.readyIn}.
          </p>
        </section>

        <section className="mt-10 border-t border-border pt-8">
          <h2 className="font-heading text-2xl sm:text-3xl">Returns and exchanges</h2>
          <ul className="mt-4 max-w-3xl list-disc space-y-3 pl-5 text-base leading-relaxed text-foreground/85">
            {SHIPPING_RETURNS.returns.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/contact?subject=returns"
              className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-7 text-sm font-bold text-primary-foreground"
            >
              Start a return
            </Link>
            <Link
              href="/faqs"
              className="inline-flex h-12 items-center justify-center rounded-full border border-primary px-7 text-sm font-bold text-foreground"
            >
              Read the FAQs
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
