import { fromNaira } from "@/lib/data/products";

/** Order value at which shipping becomes complimentary, per currency. */
export const FREE_SHIPPING_THRESHOLD = fromNaira(150000);

/** Upper limit on units of a single variant per order, regardless of stock. */
export const MAX_PER_LINE = 10;
