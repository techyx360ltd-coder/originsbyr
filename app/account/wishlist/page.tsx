import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { WishlistView } from "@/components/wishlist/wishlist-view";

export const metadata: Metadata = {
  title: "Wishlist | Origins by R",
  description: "Saved Origins by R pieces, kept on this device until you are ready to order.",
};

export default function WishlistPage() {
  return (
    <main className="flex-1">
      <PageHeader
        title="Wishlist"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Wishlist" }]}
      />
      <WishlistView />
    </main>
  );
}
