import Link from "next/link";

export type LegalSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

export function LegalDocument({
  lead,
  updated,
  sections,
  related,
}: {
  lead: string;
  updated: string;
  sections: LegalSection[];
  related: { label: string; href: string }[];
}) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
      <p className="max-w-3xl font-heading text-2xl leading-snug text-foreground sm:text-3xl">
        {lead}
      </p>
      <p className="mt-4 text-sm text-muted-foreground">Last updated {updated}</p>

      <div className="mt-10 max-w-3xl space-y-10">
        {sections.map((section) => (
          <section key={section.title} className="border-t border-border pt-8">
            <h2 className="font-heading text-2xl sm:text-3xl">{section.title}</h2>
            {section.paragraphs?.map((paragraph) => (
              <p
                key={paragraph.slice(0, 48)}
                className="mt-3 text-base leading-relaxed text-foreground/85"
              >
                {paragraph}
              </p>
            ))}
            {section.bullets && (
              <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-foreground/85">
                {section.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <nav aria-label="Related policies" className="mt-12 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-6">
        {related.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="text-sm font-bold text-foreground underline-offset-4 hover:text-secondary hover:underline"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
