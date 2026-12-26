import type { CurrencyCode } from "@/store/currency-store";

export type Price = Record<CurrencyCode, number>;

export type ProductBadge = "new" | "sale" | "best-choice";

export type ProductColor = {
  name: string;
  hex: string;
};

export type ProductCollectionTab = "new-arrivals" | "hot-items" | "best-sellers";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: Price;
  compareAtPrice?: Price;
  description: string;
  /** Omitted for one-size items such as bags and watches. */
  sizes?: string[];
  colors?: ProductColor[];
  stock: number;
  image: string;
  /** Additional images shown after `image` in the card hover gallery. */
  gallery?: string[];
  badges: ProductBadge[];
  sellingFast?: boolean;
  tabs: ProductCollectionTab[];
}

export const PRODUCT_TABS: { id: ProductCollectionTab; label: string }[] = [
  { id: "new-arrivals", label: "New Arrivals" },
  { id: "hot-items", label: "Hot Items" },
  { id: "best-sellers", label: "Best Sellers" },
];

export const fromNaira = (ngn: number): Price => ({
  NGN: ngn,
  USD: Math.round(ngn / 1500),
  GBP: Math.round(ngn / 1950),
  EUR: Math.round(ngn / 1700),
  CAD: Math.round(ngn / 1100),
});

const APPAREL_SIZES = ["S", "M", "L", "XL", "2XL", "3XL"];

const INDIGO = { name: "Indigo", hex: "#2c3f6b" };
const IVORY = { name: "Ivory", hex: "#f3ead7" };
const BLACK = { name: "Black", hex: "#1a120c" };
const WHITE = { name: "White", hex: "#f7f4ef" };
const NAVY = { name: "Navy", hex: "#1c2a44" };
const GOLD = { name: "Gold", hex: "#dca95f" };
const WINE = { name: "Wine", hex: "#6e2430" };
const CREAM = { name: "Cream", hex: "#e7d3b0" };
const SILVER = { name: "Silver", hex: "#c5c1b7" };
const NATURAL = { name: "Natural", hex: "#d8c3a5" };
const MULTI = { name: "Multi", hex: "#8a4b32" };

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=80`;

export function multiplyPrice(price: Price, quantity: number): Price {
  return Object.fromEntries(
    Object.entries(price).map(([code, value]) => [code, value * quantity])
  ) as Price;
}

export function getProductImages(product: Product): string[] {
  return [product.image, ...(product.gallery ?? [])];
}

export const PRODUCTS: Product[] = [
  {
    id: "p-001",
    slug: "ileya-adire-kaftan",
    description:
      "A relaxed, flowing kaftan in hand-dyed adire cotton. Each piece is resist-dyed by artisans in Abeokuta, so no two patterns are exactly alike.",
    sizes: APPAREL_SIZES,
    colors: [INDIGO, IVORY, WINE],
    stock: 18,
    name: "Ileya Adire Kaftan",
    category: "Kaftans",
    price: fromNaira(68000),
    image: "/images/obr2.jpeg",
    gallery: ["/images/obr6.jpeg", "/images/obr7.jpeg"],
    badges: ["new"],
    tabs: ["new-arrivals", "best-sellers"],
  },
  {
    id: "p-002",
    slug: "oko-linen-tunic",
    description:
      "A breathable linen tunic with a clean notch neckline and a single chest pocket. Easy to dress up with adire trousers or down with denim.",
    sizes: APPAREL_SIZES,
    colors: [IVORY, NATURAL, BLACK],
    stock: 24,
    name: "Oko Linen Tunic",
    category: "Shirts",
    price: fromNaira(42000),
    image: "/images/obr6.jpeg",
    gallery: ["/images/obr2.jpeg", "/images/obr8.jpeg"],
    badges: [],
    tabs: ["new-arrivals", "hot-items"],
  },
  {
    id: "p-003",
    slug: "ewa-patchwork-maxi",
    description:
      "A statement maxi dress pieced from three contrasting adire prints, with adjustable tie straps and a softly gathered drop waist.",
    sizes: APPAREL_SIZES,
    colors: [INDIGO, MULTI, WINE],
    stock: 5,
    name: "Ewa Patchwork Maxi",
    category: "Dresses",
    price: fromNaira(75000),
    compareAtPrice: fromNaira(92000),
    image: "/images/obr7.jpeg",
    gallery: ["/images/obr8.jpeg", "/images/obr2.jpeg"],
    badges: ["sale", "new"],
    tabs: ["new-arrivals", "hot-items"],
  },
  {
    id: "p-004",
    slug: "ayo-adire-trousers",
    description:
      "Wide-leg trousers in indigo adire with an elasticated waist and deep side pockets. Cropped just above the ankle for an easy, modern line.",
    sizes: APPAREL_SIZES,
    colors: [INDIGO, BLACK],
    stock: 3,
    name: "Ayo Adire Trousers",
    category: "Trousers",
    price: fromNaira(38000),
    image: "/images/obr8.jpeg",
    gallery: ["/images/obr7.jpeg", "/images/obr6.jpeg"],
    badges: ["new"],
    sellingFast: true,
    tabs: ["new-arrivals", "hot-items", "best-sellers"],
  },
  {
    id: "p-005",
    slug: "ola-agbada-set",
    description:
      "A three-piece agbada set with flowing outer robe, inner tunic and matching trousers, finished with hand embroidery at the neckline.",
    sizes: APPAREL_SIZES,
    colors: [WHITE, BLACK, NAVY],
    stock: 12,
    name: "Ola Agbada Set",
    category: "Agbada",
    price: fromNaira(185000),
    image: unsplash("photo-1507003211169-0a1dd7228f2d"),
    gallery: [
      unsplash("photo-1594938298603-c8148c4dae35"),
      unsplash("photo-1617137968427-85924c800a22"),
    ],
    badges: [],
    tabs: ["new-arrivals", "best-sellers"],
  },
  {
    id: "p-006",
    slug: "aso-oke-fila",
    description:
      "A hand-woven aso oke fila that folds into the classic side drape. The finishing touch for agbada, senator and buba sets.",
    colors: [GOLD, IVORY, WINE],
    stock: 30,
    name: "Aso Oke Fila",
    category: "Caps",
    price: fromNaira(18000),
    image: unsplash("photo-1445205170230-053b83016050"),
    gallery: [unsplash("photo-1490481651871-ab68de25d43d")],
    badges: ["best-choice"],
    tabs: ["hot-items", "best-sellers"],
  },
  {
    id: "p-007",
    slug: "ife-senator-two-piece",
    description:
      "A tailored senator top and trouser set in a smooth cotton blend, cut slim through the body with a structured mandarin collar.",
    sizes: APPAREL_SIZES,
    colors: [NAVY, BLACK, CREAM],
    stock: 6,
    name: "Ife Senator Two-Piece",
    category: "Senator",
    price: fromNaira(120000),
    compareAtPrice: fromNaira(140000),
    image: unsplash("photo-1594938298603-c8148c4dae35"),
    gallery: [
      unsplash("photo-1507679799987-c73779587ccf"),
      unsplash("photo-1593030761757-71fae45fa0e7"),
    ],
    badges: ["sale"],
    sellingFast: true,
    tabs: ["hot-items", "best-sellers"],
  },
  {
    id: "p-008",
    slug: "beaded-evening-clutch",
    description:
      "A hand-beaded evening clutch with a detachable gold chain strap, sized to hold your phone, cards and lipstick for an owambe night.",
    colors: [GOLD, BLACK, WINE],
    stock: 9,
    name: "Beaded Evening Clutch",
    category: "Purse",
    price: fromNaira(35000),
    image: unsplash("photo-1548036328-c9fa89d128fa"),
    gallery: [
      unsplash("photo-1553062407-98eeb64c6a62"),
      unsplash("photo-1599643478518-a784e5dc4c8f"),
    ],
    badges: ["new"],
    tabs: ["new-arrivals", "hot-items"],
  },
  {
    id: "p-009",
    slug: "heritage-gold-watch",
    description:
      "A gold-tone dress watch with a slim case, sapphire-coated glass and a brushed link bracelet that pairs with native and western wear alike.",
    colors: [GOLD, SILVER],
    stock: 7,
    name: "Heritage Gold Watch",
    category: "Watches",
    price: fromNaira(95000),
    compareAtPrice: fromNaira(110000),
    image: unsplash("photo-1523170335258-f5ed11844a49"),
    gallery: [unsplash("photo-1611591437281-460bfbe1220a")],
    badges: ["sale"],
    tabs: ["hot-items", "best-sellers"],
  },
  {
    id: "p-010",
    slug: "iro-and-buba-set",
    description:
      "A traditional iro and buba set with a wrap skirt and a loose-sleeved blouse, ready to style with a gele for weddings and celebrations.",
    sizes: APPAREL_SIZES,
    colors: [INDIGO, WINE, MULTI],
    stock: 15,
    name: "Iro & Buba Set",
    category: "Native",
    price: fromNaira(88000),
    image: unsplash("photo-1589156229687-496a31ad1d1f"),
    gallery: [
      unsplash("photo-1531123897727-8f129e1688ce"),
      unsplash("photo-1539109136881-3be0616acf4b"),
    ],
    badges: ["best-choice"],
    tabs: ["best-sellers", "new-arrivals"],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((product) => product.id === id);
}

export function getProductsByIds(ids: string[]): Product[] {
  return ids
    .map((id) => getProductById(id))
    .filter((product): product is Product => Boolean(product));
}

/** Same-category products first, then the rest of the catalogue. */
export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return PRODUCTS.filter((p) => p.id !== product.id)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, limit);
}

export function getProductsBySlugs(slugs: string[]): Product[] {
  return slugs
    .map((slug) => getProductBySlug(slug))
    .filter((product): product is Product => Boolean(product));
}

export function getProductsByTab(tab: ProductCollectionTab, limit = 10): Product[] {
  return PRODUCTS.filter((product) => product.tabs.includes(tab)).slice(0, limit);
}

export function productNeedsVariantChoice(product: Product): boolean {
  return Boolean(product.sizes?.length) || (product.colors?.length ?? 0) > 1;
}
