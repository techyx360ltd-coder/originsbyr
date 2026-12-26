import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";

export const metadata: Metadata = {
  title: "Wholesale | Origins by R",
  description:
    "Bulk and wholesale orders for Origins by R kaftans, native wear, and accessories, with tiered discounts from 10 pieces.",
};

const BENEFITS = [
  {
    title: "Wholesale discounts",
    text: "Save on bulk orders, with a higher discount as the quantity grows.",
  },
  {
    title: "Heritage fabrics",
    text: "Adire, aso oke, linen, and tailored native pieces made for lasting wear.",
  },
  {
    title: "Customisation",
    text: "Ask for brand colours, logo embroidery, or a finish made for your group.",
  },
  {
    title: "Delivery",
    text: "Bulk orders can be arranged for Nigeria and for customers in the diaspora.",
  },
];

const SELECTION = [
  "Kaftans, agbada, and senator sets",
  "Adire shirts, dresses, and two-piece sets",
  "Native wear, including iro and buba",
  "Caps and other accessories",
  "Custom orders for events, teams, and retail",
];

const STEPS = [
  "Choose the styles you want.",
  "Tell us the colours, sizes, and any customisation.",
  "Send your bulk order inquiry.",
  "Receive a discounted quote and confirm payment.",
  "We prepare the order and arrange delivery.",
];

const TIERS = [
  { quantity: "10–50 pieces", discount: "5% off" },
  { quantity: "50–100 pieces", discount: "15% off" },
];

const FAQS = [
  {
    question: "What is the minimum order?",
    answer: "10 pieces per collection. For example, 10 kaftans, 10 caps, or 10 trousers.",
  },
  {
    question: "Can pieces carry our logo or colours?",
    answer: "Yes. Branding and custom colours can be arranged on wholesale orders.",
  },
  {
    question: "How long does a bulk order take?",
    answer: "Most wholesale orders are ready in 7 to 14 business days, depending on quantity and customisation.",
  },
];

export default function WholesalePage() {
  return (
    <main className="flex-1">
      <PageHeader
        title="Wholesale"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Wholesale" }]}
      />

      <div className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="max-w-3xl">
          <p className="font-heading text-2xl leading-snug text-foreground sm:text-3xl">
            Bulk orders for boutiques, events, and groups
          </p>
          <p className="mt-4 text-base leading-relaxed text-foreground/85 sm:text-lg">
            Order Origins by R pieces in quantity for retail, celebrations, or a team. Choose the
            styles, share sizes and colours, and we will send a wholesale quote.
          </p>
        </div>

        <section className="mt-12">
          <h2 className="font-heading text-2xl sm:text-3xl">Why buy in bulk</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {BENEFITS.map((benefit) => (
              <li key={benefit.title} className="rounded-2xl bg-muted/70 px-5 py-5">
                <h3 className="text-sm font-bold">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/80">{benefit.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-heading text-2xl sm:text-3xl">What you can order</h2>
            <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-foreground/85 sm:text-base">
              {SELECTION.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-2xl sm:text-3xl">How it works</h2>
            <ol className="mt-5 space-y-3">
              {STEPS.map((step, index) => (
                <li key={step} className="flex gap-3 text-sm leading-relaxed text-foreground/85 sm:text-base">
                  <span className="font-heading text-secondary">{String(index + 1).padStart(2, "0")}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="font-heading text-2xl sm:text-3xl">Discount tiers</h2>
          <div className="mt-5 overflow-hidden rounded-2xl border border-border">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted text-xs font-bold uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th scope="col" className="px-4 py-3">Quantity</th>
                  <th scope="col" className="px-4 py-3">Discount</th>
                </tr>
              </thead>
              <tbody>
                {TIERS.map((tier) => (
                  <tr key={tier.quantity} className="border-t border-border">
                    <th scope="row" className="px-4 py-3 font-bold">{tier.quantity}</th>
                    <td className="px-4 py-3">{tier.discount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-foreground/75">
            The minimum wholesale order is 10 pieces per collection.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="font-heading text-2xl sm:text-3xl">Questions</h2>
          <ul className="mt-5 divide-y divide-border border-y border-border">
            {FAQS.map((item) => (
              <li key={item.question} className="py-5">
                <h3 className="text-sm font-bold sm:text-base">{item.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/80">{item.answer}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12 rounded-2xl bg-primary px-6 py-8 text-primary-foreground sm:px-8">
          <h2 className="font-heading text-2xl sm:text-3xl">How to order</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
            Send the styles, quantities, sizes, and colours you want. We will confirm availability
            and send a wholesale quote.
          </p>
          <Link
            href="/contact?subject=wholesale"
            className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-secondary px-7 text-sm font-bold text-secondary-foreground"
          >
            Start a wholesale inquiry
          </Link>
        </section>
      </div>
    </main>
  );
}
