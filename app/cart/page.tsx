import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { CartView } from "@/components/cart/cart-view";

export const metadata: Metadata = {
  title: "Cart | Origins by R",
  description: "Review the Origins by R pieces in your cart before checkout.",
};

export default function CartPage() {
  return (
    <main className="flex-1">
      <PageHeader
        title="Cart"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Cart" }]}
      />
      <CartView />
    </main>
  );
}
