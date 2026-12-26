import { fromNaira, type Price } from "@/lib/data/products";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/data/commerce";
import type { CurrencyCode } from "@/store/currency-store";

export type DeliveryMethod = "ship" | "pickup";

export type PaymentMethod = "paystack" | "card" | "apple-pay" | "paypal";

export interface CheckoutCountry {
  code: string;
  name: string;
  region: "nigeria" | "international";
}

export const CHECKOUT_COUNTRIES: CheckoutCountry[] = [
  { code: "NG", name: "Nigeria", region: "nigeria" },
  { code: "GB", name: "United Kingdom", region: "international" },
  { code: "US", name: "United States", region: "international" },
  { code: "CA", name: "Canada", region: "international" },
  { code: "IE", name: "Ireland", region: "international" },
  { code: "DE", name: "Germany", region: "international" },
  { code: "FR", name: "France", region: "international" },
  { code: "NL", name: "Netherlands", region: "international" },
  { code: "GH", name: "Ghana", region: "international" },
  { code: "ZA", name: "South Africa", region: "international" },
  { code: "AE", name: "United Arab Emirates", region: "international" },
];

export const NIGERIA_STATES = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno",
  "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT", "Gombe", "Imo",
  "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos", "Nasarawa",
  "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers", "Sokoto", "Taraba",
  "Yobe", "Zamfara",
];

export const PICKUP_LOCATION = {
  name: "Origins by R Atelier",
  line1: "12 Admiralty Way, Lekki Phase 1",
  line2: "Lagos, Nigeria",
  readyIn: "Usually ready in 24 hours",
};

export const PROMO_CODES: Record<string, { label: string; percent: number }> = {
  ORIGINS15: { label: "15% off", percent: 15 },
  WELCOME10: { label: "10% off", percent: 10 },
};

export const LAGOS_SHIPPING = fromNaira(3500);
export const NIGERIA_SHIPPING = fromNaira(5500);
export const INTERNATIONAL_SHIPPING = fromNaira(28000);
const ZERO: Price = { NGN: 0, USD: 0, GBP: 0, EUR: 0, CAD: 0 };

export function mapPrice(price: Price, fn: (amount: number, code: CurrencyCode) => number): Price {
  return {
    NGN: fn(price.NGN, "NGN"),
    USD: fn(price.USD, "USD"),
    GBP: fn(price.GBP, "GBP"),
    EUR: fn(price.EUR, "EUR"),
    CAD: fn(price.CAD, "CAD"),
  };
}

export function addPrices(a: Price, b: Price): Price {
  return mapPrice(a, (amount, code) => amount + b[code]);
}

export function shippingCost({
  method,
  countryCode,
  state,
  subtotal,
}: {
  method: DeliveryMethod;
  countryCode: string;
  state: string;
  subtotal: Price;
}): Price {
  if (method === "pickup") return ZERO;
  if (subtotal.NGN >= FREE_SHIPPING_THRESHOLD.NGN) return ZERO;

  const country = CHECKOUT_COUNTRIES.find((item) => item.code === countryCode);
  if (!country || country.region === "international") return INTERNATIONAL_SHIPPING;
  return state === "Lagos" ? LAGOS_SHIPPING : NIGERIA_SHIPPING;
}

export function shippingLabel(method: DeliveryMethod, countryCode: string, state: string) {
  if (method === "pickup") return "Pickup in store";
  const country = CHECKOUT_COUNTRIES.find((item) => item.code === countryCode);
  if (!country || country.region === "international") return "International shipping";
  return state === "Lagos" ? "Lagos delivery" : "Nationwide delivery";
}

export function applyPromo(subtotal: Price, code: string | null): { discount: Price; label: string | null } {
  if (!code) return { discount: ZERO, label: null };
  const promo = PROMO_CODES[code];
  if (!promo) return { discount: ZERO, label: null };
  return {
    discount: mapPrice(subtotal, (amount) => Math.round((amount * promo.percent) / 100)),
    label: promo.label,
  };
}
