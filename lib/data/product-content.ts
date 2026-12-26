import type { Product } from "@/lib/data/products";

export interface ProductContent {
  highlights: string[];
  fit?: string;
  materials: string;
  care: string[];
}

const APPAREL_CARE = [
  "Hand wash cold or machine wash on a gentle cycle, inside out",
  "Wash dark and indigo dyes separately for the first few washes",
  "Dry in the shade to protect the colours",
  "Warm iron on the reverse side",
];

const CONTENT_BY_CATEGORY: Record<string, ProductContent> = {
  Kaftans: {
    highlights: ["Relaxed, flowing silhouette", "Hand-dyed adire print", "Side slits for ease of movement"],
    fit: "Relaxed fit. If you are between sizes, choose your usual size.",
    materials: "100% cotton, hand-dyed using traditional adire resist techniques.",
    care: APPAREL_CARE,
  },
  Shirts: {
    highlights: ["Notch neckline", "Single chest pocket", "Breathable and lightweight"],
    fit: "Regular fit. Size up for a looser, oversized look.",
    materials: "100% linen.",
    care: APPAREL_CARE,
  },
  Dresses: {
    highlights: ["Patchwork of three adire prints", "Adjustable tie straps", "Gathered drop waist"],
    fit: "Loose fit through the body. True to size.",
    materials: "100% cotton, hand-dyed.",
    care: APPAREL_CARE,
  },
  Trousers: {
    highlights: ["Wide leg, cropped above the ankle", "Elasticated waist", "Deep side pockets"],
    fit: "Relaxed fit with an elasticated waist. True to size.",
    materials: "100% cotton, hand-dyed in indigo.",
    care: APPAREL_CARE,
  },
};

const DEFAULT_APPAREL: ProductContent = {
  highlights: ["Made to order by skilled tailors", "Traditional silhouette with a modern finish", "Ready for celebrations and everyday wear"],
  fit: "Tailored fit. Choose your usual size, or see the size guide.",
  materials: "Premium cotton blend.",
  care: ["Dry clean recommended", "Steam or warm iron on the reverse side", "Store on a padded hanger"],
};

const DEFAULT_ACCESSORY: ProductContent = {
  highlights: ["Handcrafted finish", "Gift-ready packaging", "Pairs with native and western looks"],
  materials: "See product description for materials.",
  care: ["Store in the dust bag provided", "Keep away from moisture and perfume", "Wipe clean with a soft, dry cloth"],
};

export function getProductContent(product: Product): ProductContent {
  return (
    CONTENT_BY_CATEGORY[product.category] ??
    (product.sizes?.length ? DEFAULT_APPAREL : DEFAULT_ACCESSORY)
  );
}

export interface ProductReview {
  id: string;
  author: string;
  location: string;
  date: string;
  rating: number;
  title: string;
  body: string;
  size?: string;
  verified: boolean;
}

export interface ReviewSummary {
  average: number;
  count: number;
  distribution: Record<1 | 2 | 3 | 4 | 5, number>;
}

const REVIEW_POOL: Omit<ProductReview, "id" | "size">[] = [
  { author: "Adaeze O.", location: "Lagos, Nigeria", date: "2026-11-28", rating: 5, title: "Even better in person", body: "The colours are rich and the fabric feels premium. I got so many compliments at my cousin's wedding.", verified: true },
  { author: "Tunde A.", location: "London, United Kingdom", date: "2026-11-14", rating: 5, title: "Arrived quickly to the UK", body: "Delivery took six days and the packaging was beautiful. The fit is exactly as described.", verified: true },
  { author: "Chioma N.", location: "Houston, United States", date: "2026-10-30", rating: 4, title: "Lovely piece, runs slightly large", body: "Beautiful craftsmanship. I would size down if you prefer a closer fit.", verified: true },
  { author: "Ifeoluwa B.", location: "Abuja, Nigeria", date: "2026-10-12", rating: 5, title: "My new favourite", body: "Comfortable enough for a long day and still looks elegant. Will be ordering another colour.", verified: true },
  { author: "Kelechi M.", location: "Toronto, Canada", date: "2026-09-21", rating: 4, title: "Great quality", body: "Well made and true to the photos. Customs took a couple of extra days but customer service kept me updated.", verified: false },
  { author: "Funmi S.", location: "Manchester, United Kingdom", date: "2026-09-03", rating: 5, title: "Feels like home", body: "Wearing this reminds me of home. The attention to detail is beautiful.", verified: true },
  { author: "Emeka U.", location: "Port Harcourt, Nigeria", date: "2026-08-17", rating: 3, title: "Good, but check the size guide", body: "Quality is good. I had to exchange for a bigger size, which was easy to arrange.", verified: true },
];

function seedFrom(text: string) {
  let hash = 0;
  for (const char of text) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return hash;
}

export function getProductReviews(product: Product): ProductReview[] {
  const seed = seedFrom(product.slug);
  const count = 3 + (seed % 4);
  return Array.from({ length: count }, (_, i) => {
    const review = REVIEW_POOL[(seed + i * 3) % REVIEW_POOL.length];
    const size = product.sizes?.length
      ? product.sizes[(seed + i) % product.sizes.length]
      : undefined;
    return { ...review, id: `${product.id}-r${i}`, size };
  }).sort((a, b) => b.date.localeCompare(a.date));
}

export function summarizeReviews(reviews: ProductReview[]): ReviewSummary {
  const distribution: ReviewSummary["distribution"] = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  for (const review of reviews) distribution[review.rating as 1 | 2 | 3 | 4 | 5] += 1;
  const total = reviews.reduce((sum, review) => sum + review.rating, 0);
  return {
    average: reviews.length ? Math.round((total / reviews.length) * 10) / 10 : 0,
    count: reviews.length,
    distribution,
  };
}

export interface SizeGuideRow {
  size: string;
  chest: [number, number];
  waist: [number, number];
  hip: [number, number];
}

/** Body measurements in centimetres. */
export const APPAREL_SIZE_GUIDE: SizeGuideRow[] = [
  { size: "S", chest: [86, 91], waist: [71, 76], hip: [91, 96] },
  { size: "M", chest: [96, 101], waist: [81, 86], hip: [101, 106] },
  { size: "L", chest: [106, 111], waist: [91, 96], hip: [111, 116] },
  { size: "XL", chest: [116, 121], waist: [101, 106], hip: [121, 126] },
  { size: "2XL", chest: [126, 131], waist: [111, 116], hip: [131, 136] },
  { size: "3XL", chest: [136, 141], waist: [121, 126], hip: [141, 146] },
];
