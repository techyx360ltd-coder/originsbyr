import type { Price } from "@/lib/data/products";

export interface LookItem {
  id: string;
  slug: string;
  category: string;
  name: string;
  price: Price;
  image: string;
  variants: string[];
  /** Percentage position on the look photo (0–100). */
  hotspot: { x: number; y: number };
}

export interface ShopTheLookData {
  eyebrow: string;
  title: string;
  image: string;
  items: LookItem[];
}

const fromNaira = (ngn: number): Price => ({
  NGN: ngn,
  USD: Math.round(ngn / 1500),
  GBP: Math.round(ngn / 1950),
  EUR: Math.round(ngn / 1700),
  CAD: Math.round(ngn / 1100),
});

export const SHOP_THE_LOOK: ShopTheLookData = {
  eyebrow: "Shop This Look",
  title: "Iconic Heritage Set",
  image: "/images/obr2.jpeg",
  items: [
    {
      id: "look-1",
      slug: "ewa-patchwork-maxi",
      category: "Dresses",
      name: "Ewa Patchwork Maxi",
      price: fromNaira(75000),
      image: "/images/obr7.jpeg",
      variants: ["Indigo / S", "Indigo / M", "Indigo / L", "Indigo / XL"],
      hotspot: { x: 22, y: 52 },
    },
    {
      id: "look-2",
      slug: "oko-linen-tunic",
      category: "Shirts",
      name: "Oko Linen Tunic",
      price: fromNaira(42000),
      image: "/images/obr6.jpeg",
      variants: ["Ivory / S", "Ivory / M", "Ivory / L", "Ivory / XL"],
      hotspot: { x: 48, y: 36 },
    },
    {
      id: "look-3",
      slug: "ayo-adire-trousers",
      category: "Trousers",
      name: "Ayo Adire Trousers",
      price: fromNaira(38000),
      image: "/images/obr8.jpeg",
      variants: ["Indigo / S", "Indigo / M", "Indigo / L", "Indigo / XL"],
      hotspot: { x: 52, y: 68 },
    },
  ],
};
