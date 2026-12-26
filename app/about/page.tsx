import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";

export const metadata: Metadata = {
  title: "About Us | Origins by R",
  description:
    "Origins by R brings the timeless elegance of African heritage fashion to the modern wardrobe.",
};

const ABOUT_COPY = {
  lead: "Rooted in Nigeria and built for the world, Origins by R brings the timeless elegance of African heritage fashion into the modern wardrobe.",
  body: [
    "We design ready-to-wear pieces that honour traditional craftsmanship, from vibrant Adire prints to hand-woven Aso-Oke, and give them a refined, modern tailored finish. Origins by R was created to connect the global African diaspora with culturally rich clothing that balances heritage, luxury and everyday comfort.",
  ],
  closing:
    "Wherever you are in the world, Origins by R brings a piece of home to your doorstep.",
};

export default function AboutPage() {
  return (
    <main className="flex-1">
      <PageHeader
        title="About Us"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      <section
        aria-label="About Origins by R"
        className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24"
      >
        <p className="font-heading text-2xl leading-snug text-foreground sm:text-3xl">
          {ABOUT_COPY.lead}
        </p>

        <div className="mt-8 space-y-6 border-t border-border pt-8">
          {ABOUT_COPY.body.map((paragraph) => (
            <p key={paragraph.slice(0, 32)} className="text-base leading-relaxed text-foreground/85 sm:text-lg">
              {paragraph}
            </p>
          ))}
          <p className="text-base font-bold leading-relaxed text-foreground sm:text-lg">
            {ABOUT_COPY.closing}
          </p>
        </div>
      </section>
    </main>
  );
}
