import type { Metadata } from "next";
import localFont from "next/font/local";
import { Lato } from "next/font/google";
import Script from "next/script";
import { ThemeProvider } from "@/components/theme-provider";
import { THEME_INIT_SCRIPT } from "@/lib/theme-script";
import { SiteHeader } from "@/components/layout/site-header";
import { NewsletterBanner } from "@/components/layout/newsletter-banner";
import { NewsletterCurtain } from "@/components/layout/newsletter-curtain";
import { ContactStrip } from "@/components/layout/contact-strip";
import { SiteFooter } from "@/components/layout/site-footer";
import { OffersTab } from "@/components/layout/offers-tab";
import { QuickViewModal } from "@/components/product/quick-view-modal";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { AccountModal } from "@/components/account/account-modal";
import "./globals.css";

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
});

const afronik = localFont({
  src: [
    { path: "./fonts/Afronik-Regular.otf", weight: "400", style: "normal" },
    { path: "./fonts/Afronik-Bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-afronik",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Origins by R",
  description:
    "Fashion and fashion accessories for Nigerians at home and in the diaspora.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${lato.variable} ${afronik.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Script id="origins-theme-init" strategy="beforeInteractive">
          {THEME_INIT_SCRIPT}
        </Script>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <SiteHeader />
          <NewsletterCurtain reveal={<NewsletterBanner />}>
            {children}
          </NewsletterCurtain>
          <div className="relative z-10">
            <ContactStrip />
            <SiteFooter />
          </div>
          <OffersTab />
          <QuickViewModal />
          <CartDrawer />
          <AccountModal />
        </ThemeProvider>
      </body>
    </html>
  );
}
