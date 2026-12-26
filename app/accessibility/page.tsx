import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { LegalDocument } from "@/components/legal/legal-document";
import {
  ACCESSIBILITY_LEAD,
  ACCESSIBILITY_SECTIONS,
  LEGAL_RELATED,
  LEGAL_UPDATED,
} from "@/lib/data/legal";

export const metadata: Metadata = {
  title: "Accessibility | Origins by R",
  description:
    "How Origins by R works to keep this shop usable with a keyboard, a screen reader, or magnification.",
};

export default function AccessibilityPage() {
  return (
    <main className="flex-1">
      <PageHeader
        title="Accessibility"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Accessibility" }]}
      />
      <LegalDocument
        lead={ACCESSIBILITY_LEAD}
        updated={LEGAL_UPDATED}
        sections={ACCESSIBILITY_SECTIONS}
        related={LEGAL_RELATED.accessibility}
      />
    </main>
  );
}
