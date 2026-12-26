import type { CurrencyCode } from "@/store/currency-store";

export type HeroTone = "sage" | "terracotta" | "cocoa";

export interface HeroFeature {
  id: string;
  eyebrow: string;
  title: string;
  cta: { label: string; href: string };
  image: string;
}

export interface HeroSpotlight extends Omit<HeroFeature, "id"> {
  tone: HeroTone;
}

export interface HeroOffer {
  title: string;
  startingPrice: Record<CurrencyCode, number>;
  cta: { label: string; href: string };
  image: string;
  tone: HeroTone;
}

export interface HeroContent {
  features: HeroFeature[];
  spotlight: HeroSpotlight;
  offers: [HeroOffer, HeroOffer];
}

export const HERO_CONTENT: HeroContent = {
  features: [
    {
      id: "festive-26",
      eyebrow: "Festive '26 Collection",
      title: "Heritage Reimagined",
      cta: { label: "Shop Collection", href: "/shop?collection=festive-edit" },
      image: "/images/obr2.jpeg",
    },
    {
      id: "owambe-edit",
      eyebrow: "The Owambe Edit",
      title: "Crafted For Celebration",
      cta: { label: "Explore Edit", href: "/shop?collection=owambe-edit" },
      image: "/images/obr7.jpeg",
    },
    {
      id: "diaspora-tailoring",
      eyebrow: "Limited Release",
      title: "Modern Earth Tailoring",
      cta: { label: "Shop Now", href: "/shop?collection=native" },
      image: "/images/obr8.jpeg",
    },
  ],
  spotlight: {
    eyebrow: "New Arrivals",
    title: "Adire Edit",
    cta: { label: "Shop Now", href: "/shop?collection=adire,new-arrivals&sort=new" },
    image: "/images/obr6.jpeg",
    tone: "sage",
  },
  offers: [
    {
      title: "Saving 30% Agbada & Senator",
      startingPrice: { NGN: 85000, USD: 60, GBP: 48, EUR: 55, CAD: 82 },
      cta: { label: "Shop", href: "/shop?collection=native" },
      image: "/images/obr7.jpeg",
      tone: "terracotta",
    },
    {
      title: "Timeless Watches",
      startingPrice: { NGN: 45000, USD: 32, GBP: 26, EUR: 30, CAD: 44 },
      cta: { label: "Shop", href: "/shop?accessory=watches" },
      image: "/images/obr8.jpeg",
      tone: "cocoa",
    },
  ],
};

export const OFFERS_TAB = {
  label: "Special offers for you",
  href: "/shop?collection=sale",
};
