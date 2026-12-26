import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { GiftCardsCatalog } from "@/components/product/gift-cards-catalog";
import { getGiftCards } from "@/lib/data/gift-cards";

export const metadata: Metadata = {
  title: "Gift Cards | Origins by R",
  description: "Give the gift of heritage fashion with an Origins by R gift card.",
};

export default function GiftCardsPage() {
  const giftCards = getGiftCards();

  return (
    <main className="flex-1">
      <PageHeader
        title="Gift Cards"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gift Cards" }]}
      />

      <section
        aria-label="Gift cards"
        className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24"
      >
        <GiftCardsCatalog giftCards={giftCards} />
      </section>
    </main>
  );
}
