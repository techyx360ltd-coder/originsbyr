"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronUp, Globe } from "lucide-react";
import {
  CURRENCIES,
  type CurrencyCode,
  useCurrencyStore,
} from "@/store/currency-store";
import { HoverFillPill } from "@/components/ui/hover-fill";

const FOOTER_COLUMNS = [
  {
    title: "Company",
    links: [
      { label: "Our Story", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "FAQs", href: "/faqs" },
      { label: "Blog", href: "/blog" },
      { label: "Find a Store", href: "/stores" },
    ],
  },
  {
    title: "Collection",
    links: [
      { label: "Just Dropped", href: "/shop?sort=new" },
      { label: "Best Sellers", href: "/shop?collection=bestsellers" },
      { label: "Adire", href: "/shop?collection=adire" },
      { label: "Native", href: "/shop?collection=native" },
      { label: "Suits", href: "/shop?collection=suits" },
      { label: "Accessories", href: "/shop?accessory=caps,purse,watches" },
    ],
  },
  {
    title: "Get Help",
    links: [
      { label: "Help Center", href: "/faqs" },
      { label: "Live Chat", href: "/contact" },
      { label: "Return Policy", href: "/shipping-and-returns" },
      { label: "Shipping Info", href: "/shipping-and-returns" },
      { label: "Size Chart", href: "/size-chart" },
      { label: "Wholesale", href: "/wholesale" },
    ],
  },
];

const LEGAL_LINKS = [
  { label: "Accessibility", href: "/accessibility" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
];

const PAYMENT_METHODS = ["VISA", "Mastercard", "AMEX", "PayPal", "Verve"];

const SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
        <path d="M13.5 21v-8.2h2.75l.41-3.2H13.5V7.56c0-.93.26-1.56 1.59-1.56h1.7V3.14c-.3-.04-1.31-.14-2.49-.14-2.46 0-4.15 1.5-4.15 4.26V9.6H7.37v3.2h2.78V21h3.35z" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "https://x.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-3.5" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://tiktok.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
      </svg>
    ),
  },
  {
    label: "Pinterest",
    href: "https://pinterest.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden="true">
        <path d="M12.017 2C6.486 2 2 6.486 2 12.017c0 4.242 2.636 7.868 6.357 9.327-.088-.792-.167-2.008.035-2.872.182-.78 1.172-4.968 1.172-4.968s-.299-.598-.299-1.482c0-1.388.805-2.425 1.807-2.425.852 0 1.264.64 1.264 1.407 0 .857-.546 2.139-.828 3.328-.236.995.499 1.807 1.48 1.807 1.777 0 3.143-1.874 3.143-4.579 0-2.394-1.72-4.068-4.177-4.068-2.845 0-4.515 2.134-4.515 4.34 0 .859.331 1.781.744 2.281a.3.3 0 0 1 .069.288l-.278 1.133c-.044.183-.145.222-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.966-.527-2.292-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.531 0 10.017-4.486 10.017-10.017C22.034 6.486 17.548 2 12.017 2z" />
      </svg>
    ),
  },
];

export function SiteFooter() {
  const { currency, setCurrency } = useCurrencyStore();
  const [currencyOpen, setCurrencyOpen] = React.useState(false);
  const currencyRef = React.useRef<HTMLDivElement>(null);

  const activeCurrency =
    CURRENCIES.find((c) => c.code === currency) ?? CURRENCIES[0];

  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        currencyRef.current &&
        !currencyRef.current.contains(event.target as Node)
      ) {
        setCurrencyOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setCurrencyOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleSelectCurrency = (code: CurrencyCode) => {
    setCurrency(code);
    setCurrencyOpen(false);
  };

  return (
    <footer className="border-t border-border bg-background text-foreground">
      <div className="mx-auto w-full max-w-7xl px-4 pt-12 pb-8 sm:px-6 lg:px-8 lg:pt-16">
        {/* Top Row: Brand / Store Locator + Link Columns */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left: Logo Card + Store CTA */}
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center lg:col-span-5">
            <Link
              href="/"
              aria-label="Origins by R home"
              className="flex size-36 shrink-0 items-center justify-center rounded-2xl bg-primary p-5 shadow-sm transition-transform duration-300 hover:scale-[1.02]"
            >
              <Image
                src="/images/logo.png"
                alt="Origins by R"
                width={146}
                height={76}
                className="h-auto w-full object-contain"
              />
            </Link>

            <div className="space-y-4">
              <p className="font-heading text-xl leading-snug text-foreground sm:text-2xl">
                Find one of our
                <br />
                stores nearest you.
              </p>
              <Link href="/stores" className="inline-block">
                <HoverFillPill
                  className="bg-primary px-7 py-3 text-sm text-primary-foreground"
                  fillClassName="bg-secondary"
                >
                  Find A Store
                </HoverFillPill>
              </Link>
            </div>
          </div>

          {/* Right: 3 Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="font-heading text-sm font-bold tracking-[0.1em] uppercase text-foreground">
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-secondary transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Middle Row: Currency Picker + Payment Badges & Social Icons */}
        <div className="mt-14 flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div className="space-y-4">
            {/* Currency Selector */}
            <div className="relative inline-block" ref={currencyRef}>
              <button
                type="button"
                onClick={() => setCurrencyOpen((prev) => !prev)}
                aria-expanded={currencyOpen}
                aria-label="Select currency"
                className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-secondary transition-colors cursor-pointer"
              >
                <Globe className="size-4 text-secondary" />
                <span>{activeCurrency.label}</span>
                <ChevronUp
                  className={`size-4 transition-transform duration-200 ${
                    currencyOpen ? "" : "rotate-180"
                  }`}
                />
              </button>

              <AnimatePresence>
                {currencyOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.15 }}
                    className="absolute bottom-full left-0 mb-2 w-36 rounded-md border border-secondary/30 bg-primary py-1 text-primary-foreground shadow-lg z-40"
                  >
                    {CURRENCIES.map((option) => (
                      <button
                        key={option.code}
                        type="button"
                        onClick={() => handleSelectCurrency(option.code)}
                        className={`flex w-full items-center justify-between px-3 py-1.5 text-left text-xs tracking-wider transition-colors cursor-pointer ${
                          option.code === currency
                            ? "bg-secondary/20 text-secondary font-semibold"
                            : "text-primary-foreground/85 hover:bg-white/5 hover:text-secondary"
                        }`}
                      >
                        <span>{option.code}</span>
                        <span className="opacity-75">{option.symbol}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Payment Badges */}
            <div className="flex flex-wrap items-center gap-2">
              {PAYMENT_METHODS.map((method) => (
                <span
                  key={method}
                  className="inline-flex h-7 items-center justify-center rounded border border-border bg-muted/60 px-2.5 text-[10px] font-bold tracking-wider uppercase text-foreground/80"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-2.5">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="inline-flex size-10 items-center justify-center rounded-full border border-border text-foreground transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Row: Copyright + Legal Links */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© 2026 Origins by R. Powered by TechyX360</p>

          <div className="flex flex-wrap items-center gap-6">
            {LEGAL_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
