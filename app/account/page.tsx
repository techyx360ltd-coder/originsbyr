import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { AccountView } from "@/components/account/account-view";

export const metadata: Metadata = {
  title: "Account | Origins by R",
  description: "Your Origins by R account, wishlist, and shopping details.",
};

export default function AccountPage() {
  return (
    <main className="flex-1">
      <PageHeader
        title="Account"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Account" }]}
      />
      <AccountView />
    </main>
  );
}
