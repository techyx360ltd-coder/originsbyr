import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { CompareView } from "@/components/compare/compare-view";

export const metadata: Metadata = {
  title: "Compare | Origins by R",
  description: "Compare Origins by R pieces side by side before you choose.",
};

export default function ComparePage() {
  return (
    <main className="flex-1">
      <PageHeader
        title="Compare"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Compare" }]}
      />
      <CompareView />
    </main>
  );
}
