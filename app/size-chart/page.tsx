import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { SizeChartView } from "@/components/size-chart/size-chart-view";

export const metadata: Metadata = {
  title: "Size Chart | Origins by R",
  description:
    "Find your Origins by R size for kaftans, shirts, dresses, trousers, agbada, senator sets, native wear, and caps.",
};

export default function SizeChartPage() {
  return (
    <main className="flex-1">
      <PageHeader
        title="Size Chart"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Size Chart" }]}
      />
      <SizeChartView />
    </main>
  );
}
