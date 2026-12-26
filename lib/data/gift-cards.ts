import { fromNaira, type Price } from "@/lib/data/products";

export interface GiftCard {
  id: string;
  slug: string;
  brand: string;
  name: string;
  image: string;
  startingPrice: Price;
}

export const GIFT_CARDS: GiftCard[] = [
  {
    id: "gc-001",
    slug: "origins-by-r-classic-gift-card",
    brand: "Origins by R",
    name: "Origins by R Classic Gift Card",
    image: "/images/gift-card.png",
    startingPrice: fromNaira(25000),
  },
  {
    id: "gc-002",
    slug: "origins-by-r-signature-gift-card",
    brand: "Origins by R",
    name: "Origins by R Signature Gift Card",
    image: "/images/gift-card.png",
    startingPrice: fromNaira(50000),
  },
  {
    id: "gc-003",
    slug: "origins-by-r-luxury-gift-card",
    brand: "Origins by R",
    name: "Origins by R Luxury Gift Card",
    image: "/images/gift-card.png",
    startingPrice: fromNaira(100000),
  },
];

export function getGiftCards(): GiftCard[] {
  return GIFT_CARDS;
}
