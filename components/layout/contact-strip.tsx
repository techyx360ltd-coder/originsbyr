import type { LucideIcon } from "lucide-react";
import { MapPin, MessageSquareText, Phone, Send } from "lucide-react";
import { CONTACT_DETAILS } from "@/lib/data/contact";

const CONTACT_ITEMS: {
  icon: LucideIcon;
  title: string;
  lines: { text: string; href?: string }[];
}[] = [
  {
    icon: MessageSquareText,
    title: "Customer Service",
    lines: [{ text: CONTACT_DETAILS.hours }],
  },
  {
    icon: Phone,
    title: "Call Us",
    lines: [{ text: CONTACT_DETAILS.phone, href: CONTACT_DETAILS.phoneHref }],
  },
  {
    icon: Send,
    title: "Get in Touch",
    lines: [{ text: CONTACT_DETAILS.email, href: CONTACT_DETAILS.emailHref }],
  },
  {
    icon: MapPin,
    title: "Address",
    lines: CONTACT_DETAILS.addressLines.map((text) => ({ text })),
  },
];

export function ContactStrip() {
  return (
    <section
      aria-label="Contact details"
      className="border-t border-border bg-background"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:gap-0 lg:px-8">
        {CONTACT_ITEMS.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className={`flex items-start gap-4 lg:px-8 ${
                index > 0 ? "lg:border-l lg:border-border" : ""
              } ${index === 0 ? "lg:pl-0" : ""}`}
            >
              <Icon
                aria-hidden
                strokeWidth={1.6}
                className="mt-0.5 size-6 shrink-0 text-foreground"
              />
              <div className="space-y-1">
                <h3 className="font-heading text-sm font-bold text-foreground">
                  {item.title}
                </h3>
                {item.lines.map((line) =>
                  line.href ? (
                    <a
                      key={line.text}
                      href={line.href}
                      className="block text-sm text-muted-foreground underline-offset-4 hover:text-secondary hover:underline transition-colors"
                    >
                      {line.text}
                    </a>
                  ) : (
                    <p key={line.text} className="text-sm text-muted-foreground">
                      {line.text}
                    </p>
                  )
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
