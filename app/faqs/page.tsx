import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { FaqView } from "@/components/faq/faq-view";

export const metadata: Metadata = {
  title: "FAQs | Origins by R",
  description:
    "Answers about Origins by R orders, shipping, returns, sizing, and wholesale.",
};

export default function FaqsPage() {
  return (
    <main className="flex-1">
      <PageHeader
        title="FAQs"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQs" }]}
      />
      <FaqView />
    </main>
  );
}
