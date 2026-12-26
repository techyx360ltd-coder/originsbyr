import type { Product } from "@/lib/data/products";

function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function stem(word: string) {
  if (word.length > 4 && word.endsWith("ies")) return `${word.slice(0, -3)}y`;
  if (word.length > 3 && word.endsWith("ses")) return word.slice(0, -2);
  if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss")) return word.slice(0, -1);
  return word;
}

export function searchTokens(query: string) {
  return normalize(query)
    .split(" ")
    .filter(Boolean)
    .map(stem);
}

function productHaystack(product: Product) {
  return normalize([product.name, product.category, product.slug.replace(/-/g, " ")].join(" "));
}

function productDescription(product: Product) {
  return normalize(product.description);
}

function tokenMatches(haystack: string, token: string) {
  return haystack.split(" ").some((word) => {
    const stemmed = stem(word);
    return stemmed === token || stemmed.startsWith(token) || token.startsWith(stemmed);
  });
}

function nameOrCategoryMatches(product: Product, token: string) {
  return tokenMatches(normalize(`${product.name} ${product.category}`), token);
}

export function readSearchQuery(value: string | string[] | undefined) {
  const query = Array.isArray(value) ? value[0] : value;
  return query?.trim() ?? "";
}

export function searchProducts(products: Product[], query: string) {
  const tokens = searchTokens(query);
  if (tokens.length === 0) return [];

  const scored = products.map((product) => {
    const haystack = productHaystack(product);
    const description = productDescription(product);
    const matched = tokens.filter((token) => tokenMatches(haystack, token));
    const described = tokens.filter(
      (token) => tokenMatches(haystack, token) || tokenMatches(description, token)
    );
    return {
      product,
      matched: matched.length,
      all: matched.length === tokens.length,
      described: described.length === tokens.length,
      named: tokens.some((token) => nameOrCategoryMatches(product, token)),
    };
  });

  const exact = scored.filter((item) => item.all);
  const described = scored.filter((item) => item.described);
  const pool =
    exact.length > 0 ? exact : described.length > 0 ? described : scored.filter((item) => item.named);

  return pool
    .sort((a, b) => b.matched - a.matched || a.product.name.localeCompare(b.product.name))
    .map((item) => item.product);
}
