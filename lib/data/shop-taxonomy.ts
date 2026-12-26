import type { Product } from "@/lib/data/products";

export type ShopDepartment = "collections" | "accessories";

export type ShopCollectionId =
  | "adire"
  | "native"
  | "suits"
  | "new-arrivals"
  | "bestsellers"
  | "wedding-edit"
  | "owambe-edit"
  | "festive-edit"
  | "diaspora-edit"
  | "limited-edition"
  | "sale";

export type ShopAccessoryId =
  | "caps"
  | "purse"
  | "watches"
  | "new-arrivals";

export interface ShopFilterGroup<Id extends string> {
  id: Id;
  label: string;
  categories: string[];
}

/** Apparel groups from the Collections mega menu, plus the editorial edits. */
export const SHOP_COLLECTIONS: { id: ShopCollectionId; label: string; group: "range" | "edit" }[] = [
  { id: "adire", label: "Adire", group: "range" },
  { id: "native", label: "Native", group: "range" },
  { id: "suits", label: "Suits", group: "range" },
  { id: "new-arrivals", label: "New Arrivals", group: "edit" },
  { id: "bestsellers", label: "Bestsellers", group: "edit" },
  { id: "wedding-edit", label: "Wedding Edit", group: "edit" },
  { id: "owambe-edit", label: "Owambe Edit", group: "edit" },
  { id: "festive-edit", label: "Festive Edit", group: "edit" },
  { id: "diaspora-edit", label: "Diaspora Edit", group: "edit" },
  { id: "limited-edition", label: "Limited Edition", group: "edit" },
  { id: "sale", label: "Sale", group: "edit" },
];

export const SHOP_ACCESSORIES: { id: ShopAccessoryId; label: string }[] = [
  { id: "caps", label: "Caps" },
  { id: "purse", label: "Purse" },
  { id: "watches", label: "Watches" },
  { id: "new-arrivals", label: "New Arrivals" },
];

const COLLECTION_CATEGORIES: Record<"adire" | "native" | "suits", string[]> = {
  adire: ["Kaftans", "Shirts", "Dresses", "Trousers", "Kimonos", "Wrap Skirts"],
  native: ["Agbada", "Senator", "Native", "Buba & Sokoto", "Iro & Buba", "Aso Oke"],
  suits: ["Suits", "Blazers", "Waistcoats", "Tuxedos"],
};

const ACCESSORY_CATEGORIES: Record<Exclude<ShopAccessoryId, "new-arrivals">, string[]> = {
  caps: ["Caps"],
  purse: ["Purse"],
  watches: ["Watches"],
};

const ACCESSORY_SET = new Set(["Caps", "Purse", "Watches"]);

const RANGE_COLLECTIONS = new Set<ShopCollectionId>(["adire", "native", "suits"]);

const COLLECTION_ALIASES: Record<string, ShopCollectionId> = {
  adire: "adire",
  native: "native",
  suits: "suits",
  "new-arrivals": "new-arrivals",
  "new arrivals": "new-arrivals",
  "new-season": "new-arrivals",
  "new season": "new-arrivals",
  bestsellers: "bestsellers",
  "best-sellers": "bestsellers",
  "best sellers": "bestsellers",
  "wedding-edit": "wedding-edit",
  "wedding edit": "wedding-edit",
  wedding: "wedding-edit",
  "owambe-edit": "owambe-edit",
  "owambe edit": "owambe-edit",
  owambe: "owambe-edit",
  "festive-edit": "festive-edit",
  "festive edit": "festive-edit",
  festive: "festive-edit",
  "diaspora-edit": "diaspora-edit",
  "diaspora edit": "diaspora-edit",
  diaspora: "diaspora-edit",
  "limited-edition": "limited-edition",
  "limited edition": "limited-edition",
  limited: "limited-edition",
  sale: "sale",
};

const CATEGORY_ALIASES: Record<string, string> = {
  "iro and buba": "Native",
  "iro buba": "Native",
  "caps and fila": "Caps",
  "hats and fila": "Caps",
  fila: "Caps",
  bags: "Purse",
  shirts: "Shirts",
  "adire shirts": "Shirts",
  dresses: "Dresses",
  "adire dresses": "Dresses",
};

function categoryKey(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const ACCESSORY_ALIASES: Record<string, ShopAccessoryId> = {
  caps: "caps",
  cap: "caps",
  fila: "caps",
  purse: "purse",
  purses: "purse",
  bags: "purse",
  watches: "watches",
  watch: "watches",
  "new-arrivals": "new-arrivals",
  "new arrivals": "new-arrivals",
};

export function isAccessoryProduct(product: Product) {
  return ACCESSORY_SET.has(product.category);
}

export function productMatchesCollection(product: Product, id: ShopCollectionId) {
  if (id === "adire" || id === "native" || id === "suits") {
    return COLLECTION_CATEGORIES[id].includes(product.category);
  }
  if (id === "new-arrivals") return product.tabs.includes("new-arrivals");
  if (id === "bestsellers") return product.tabs.includes("best-sellers");
  if (id === "sale") return Boolean(product.compareAtPrice) || product.badges.includes("sale");
  if (id === "limited-edition") return product.badges.includes("best-choice");
  if (id === "wedding-edit") {
    return ["Agbada", "Senator", "Native", "Dresses", "Kaftans"].includes(product.category);
  }
  if (id === "owambe-edit") {
    return ["Dresses", "Kaftans", "Agbada", "Native", "Purse"].includes(product.category);
  }
  if (id === "festive-edit") {
    return product.tabs.includes("new-arrivals") || product.tabs.includes("best-sellers");
  }
  if (id === "diaspora-edit") {
    return !isAccessoryProduct(product);
  }
  return false;
}

export function productMatchesAccessory(product: Product, id: ShopAccessoryId) {
  if (id === "new-arrivals") {
    return isAccessoryProduct(product) && product.tabs.includes("new-arrivals");
  }
  return ACCESSORY_CATEGORIES[id].includes(product.category);
}

export function productCollectionIds(product: Product): ShopCollectionId[] {
  return SHOP_COLLECTIONS.filter((item) => productMatchesCollection(product, item.id)).map(
    (item) => item.id
  );
}

export function productAccessoryIds(product: Product): ShopAccessoryId[] {
  return SHOP_ACCESSORIES.filter((item) => productMatchesAccessory(product, item.id)).map(
    (item) => item.id
  );
}

function splitParam(value: string | string[] | undefined) {
  const raw = Array.isArray(value) ? value.join(",") : value;
  if (!raw) return [];
  return raw
    .split(",")
    .map((part) => part.trim().toLowerCase())
    .filter(Boolean);
}

export interface ShopSearchState {
  collections: ShopCollectionId[];
  accessories: ShopAccessoryId[];
  categories: string[];
  sort?: "newest";
}

export function shopHref(input: {
  collection?: ShopCollectionId | ShopCollectionId[];
  accessory?: ShopAccessoryId | ShopAccessoryId[] | "all";
  category?: string;
  sort?: "newest";
}) {
  const collections = input.collection
    ? Array.isArray(input.collection)
      ? input.collection
      : [input.collection]
    : [];
  const accessories =
    input.accessory === "all"
      ? (["caps", "purse", "watches"] as ShopAccessoryId[])
      : input.accessory
        ? Array.isArray(input.accessory)
          ? input.accessory
          : [input.accessory]
        : [];
  const query = serializeShopSearch({
    collections,
    accessories,
    categories: input.category ? [input.category] : [],
    sort: input.sort,
  });
  return query ? `/shop?${query}` : "/shop";
}

export function parseShopSearch(
  params: Record<string, string | string[] | undefined>
): ShopSearchState {
  const collections = new Set<ShopCollectionId>();
  const accessories = new Set<ShopAccessoryId>();
  const categories: string[] = [];

  for (const token of splitParam(params.collection)) {
    const id = COLLECTION_ALIASES[token];
    if (id) collections.add(id);
  }
  for (const token of splitParam(params.accessory)) {
    const id = ACCESSORY_ALIASES[token];
    if (id) accessories.add(id);
  }

  const rawCategories = Array.isArray(params.category)
    ? params.category
    : params.category
      ? params.category.split(",")
      : [];

  for (const raw of rawCategories) {
    const label = raw.trim();
    if (!label) continue;
    const token = label.toLowerCase();
    if (token === "accessories") {
      accessories.add("caps");
      accessories.add("purse");
      accessories.add("watches");
      continue;
    }
    if (token === "collections") continue;

    const collection = COLLECTION_ALIASES[token];
    if (
      collection &&
      (collection === "adire" ||
        collection === "native" ||
        collection === "suits" ||
        token.includes("-") ||
        token.includes(" "))
    ) {
      collections.add(collection);
      continue;
    }

    const accessory = ACCESSORY_ALIASES[token];
    if (accessory && accessory !== "new-arrivals") {
      accessories.add(accessory);
      continue;
    }

    categories.push(CATEGORY_ALIASES[categoryKey(label)] ?? label);
  }

  const sortRaw = Array.isArray(params.sort) ? params.sort[0] : params.sort;
  const sort = sortRaw === "new" || sortRaw === "newest" ? "newest" : undefined;

  return {
    collections: [...collections],
    accessories: [...accessories],
    categories,
    sort,
  };
}

export function serializeShopSearch(state: ShopSearchState) {
  const params = new URLSearchParams();
  if (state.collections.length) params.set("collection", state.collections.join(","));
  if (state.accessories.length) params.set("accessory", state.accessories.join(","));
  if (state.categories.length === 1) params.set("category", state.categories[0]);
  if (state.categories.length > 1) params.set("category", state.categories.join(","));
  if (state.sort === "newest") params.set("sort", "new");
  return params.toString();
}

export function productMatchesShopFilters(
  product: Product,
  state: ShopSearchState
) {
  const range = state.collections.filter((id) => RANGE_COLLECTIONS.has(id));
  const edits = state.collections.filter((id) => !RANGE_COLLECTIONS.has(id));
  const hasFilter =
    range.length > 0 ||
    edits.length > 0 ||
    state.accessories.length > 0 ||
    state.categories.length > 0;
  if (!hasFilter) return true;

  const accessoryTypes = state.accessories.filter((id) => id !== "new-arrivals");
  const wantsNewAccessories = state.accessories.includes("new-arrivals");

  const inRange = range.some((id) => productMatchesCollection(product, id));
  const inEdit = edits.some((id) => productMatchesCollection(product, id));
  const inAccessoryType = accessoryTypes.some((id) => productMatchesAccessory(product, id));
  const inNewAccessories = productMatchesAccessory(product, "new-arrivals");
  const inCategory = state.categories.some((category) => {
    const wanted = CATEGORY_ALIASES[categoryKey(category)] ?? category;
    return categoryKey(product.category) === categoryKey(wanted);
  });

  const editOk = edits.length === 0 || inEdit;
  const categoryOk = state.categories.length === 0 || inCategory;
  const accessoryOk =
    (accessoryTypes.length === 0 || inAccessoryType) &&
    (!wantsNewAccessories || inNewAccessories);

  // Picking both a clothing range and an accessory type shows either group.
  if (range.length > 0 && state.accessories.length > 0) {
    const inAccessoryGroup =
      accessoryTypes.length > 0 ? inAccessoryType : inNewAccessories || isAccessoryProduct(product);
    return (inRange || inAccessoryGroup) && editOk && categoryOk;
  }

  const rangeOk = range.length === 0 || inRange;
  return rangeOk && accessoryOk && editOk && categoryOk;
}
