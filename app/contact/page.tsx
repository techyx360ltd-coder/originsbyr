import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { ContactForm } from "@/components/contact/contact-form";
import { ContactSocials } from "@/components/contact/contact-socials";
import { CONTACT_DETAILS, contactSubjectFromQuery } from "@/lib/data/contact";

export const metadata: Metadata = {
  title: "Contact Us | Origins by R",
  description: "Contact Origins by R about an order, sizing, wholesale, or a return.",
};

type ContactPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

async function ContactFormFromQuery({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const subject = contactSubjectFromQuery(params.subject);
  return <ContactForm key={subject} initialSubject={subject} />;
}

export default function ContactPage({ searchParams }: ContactPageProps) {
  return (
    <main className="flex-1">
      <PageHeader
        title="Contact Us"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14 lg:px-8 lg:pb-24">
        <div>
          <p className="max-w-2xl text-base leading-relaxed text-foreground/85">
            Questions about a piece, an order, sizing, or a wholesale request? Send a message and we
            will get back to you.
          </p>
          <div className="mt-6">
            <Suspense
              fallback={
                <div className="h-[520px] rounded-2xl border border-border bg-card" aria-hidden />
              }
            >
              <ContactFormFromQuery searchParams={searchParams} />
            </Suspense>
          </div>
        </div>

        <div className="h-fit">
          <aside className="rounded-2xl bg-muted/70 p-6">
            <h2 className="font-heading text-2xl">Reach us</h2>
            <p className="mt-2 text-sm text-foreground/75">{CONTACT_DETAILS.hours}</p>

            <ul className="mt-6 space-y-5">
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-secondary" />
                <div>
                  <p className="text-sm font-bold">Phone</p>
                  <a href={CONTACT_DETAILS.phoneHref} className="text-sm text-foreground/80 hover:text-secondary">
                    {CONTACT_DETAILS.phone}
                  </a>
                </div>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-secondary" />
                <div>
                  <p className="text-sm font-bold">Email</p>
                  <a href={CONTACT_DETAILS.emailHref} className="text-sm text-foreground/80 hover:text-secondary">
                    {CONTACT_DETAILS.email}
                  </a>
                </div>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-secondary" />
                <div>
                  <p className="text-sm font-bold">Address</p>
                  {CONTACT_DETAILS.addressLines.map((line) => (
                    <p key={line} className="text-sm text-foreground/80">
                      {line}
                    </p>
                  ))}
                </div>
              </li>
            </ul>
          </aside>
          <ContactSocials />
        </div>
      </div>
    </main>
  );
}
