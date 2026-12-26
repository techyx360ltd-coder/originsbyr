import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { LegalDocument } from "@/components/legal/legal-document";
import { LEGAL_RELATED, LEGAL_UPDATED, TERMS_LEAD, TERMS_SECTIONS } from "@/lib/data/legal";

export const metadata: Metadata = {
  title: "Terms of Service | Origins by R",
  description: "The terms for shopping with Origins by R, placing an order, and using this website.",
};

export default function TermsPage() {
  return (
    <main className="flex-1">
      <PageHeader
        title="Terms of Service"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms of Service" }]}
      />
      <LegalDocument
        lead={TERMS_LEAD}
        updated={LEGAL_UPDATED}
        sections={TERMS_SECTIONS}
        related={LEGAL_RELATED.terms}
      />
    </main>
  );
}
