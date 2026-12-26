import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { LegalDocument } from "@/components/legal/legal-document";
import {
  LEGAL_RELATED,
  LEGAL_UPDATED,
  PRIVACY_LEAD,
  PRIVACY_SECTIONS,
} from "@/lib/data/legal";

export const metadata: Metadata = {
  title: "Privacy Policy | Origins by R",
  description:
    "How Origins by R uses contact, order, account, and browsing information.",
};

export default function PrivacyPage() {
  return (
    <main className="flex-1">
      <PageHeader
        title="Privacy Policy"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />
      <LegalDocument
        lead={PRIVACY_LEAD}
        updated={LEGAL_UPDATED}
        sections={PRIVACY_SECTIONS}
        related={LEGAL_RELATED.privacy}
      />
    </main>
  );
}
