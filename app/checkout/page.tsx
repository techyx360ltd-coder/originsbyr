import type { Metadata } from "next";
import { CheckoutView } from "@/components/checkout/checkout-view";

export const metadata: Metadata = {
  title: "Checkout | Origins by R",
  description: "Complete your Origins by R order with secure delivery or store pickup.",
};

export default function CheckoutPage() {
  return (
    <main className="flex-1">
      <CheckoutView />
    </main>
  );
}
