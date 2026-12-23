import type { Product } from "@/types/product";

export interface ProductFilters {
  category?: string[]; // only rendered on the all-collections / search pages
  colour?: string[];
  occasion?: string[];
  style?: string[];
  availability?: "in-stock";
  minPrice?: number;
  maxPrice?: number;
  sort?: "featured" | "newest" | "price-asc" | "price-desc";
  query?: string;
}

// Next.js gives searchParams as Record<string, string | string[] | undefined>.
// Call this the same way on every page that uses FilterSidebar/SortDropdown,
// so the query-string shape — and therefore the URL people can bookmark or
// share — stays identical everywhere.
export function parseFilters(
  searchParams: Record<string, string | string[] | undefined>
): ProductFilters {
  const toArray = (value: string | string[] | undefined) =>
    value === undefined ? [] : Array.isArray(value) ? value : [value];

  return {
    category: toArray(searchParams.category),
    colour: toArray(searchParams.colour),
    occasion: toArray(searchParams.occasion),
    style: toArray(searchParams.style),
    availability: searchParams.availability === "in-stock" ? "in-stock" : undefined,
    minPrice: searchParams.minPrice ? Number(searchParams.minPrice) : undefined,
    maxPrice: searchParams.maxPrice ? Number(searchParams.maxPrice) : undefined,
    sort: (searchParams.sort as ProductFilters["sort"]) ?? "featured",
    query: typeof searchParams.q === "string" ? searchParams.q : undefined,
  };
}

export function filterAndSortProducts(products: Product[], filters: ProductFilters): Product[] {
  let result = [...products];

  if (filters.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (p) => p.name.toLowerCase().includes(q) || (p.description?.toLowerCase().includes(q) ?? false)
    );
  }

  if (filters.category && filters.category.length > 0) {
    result = result.filter((p) => filters.category!.includes(p.category));
  }

  if (filters.colour && filters.colour.length > 0) {
    result = result.filter((p) => p.colours?.some((c) => filters.colour!.includes(c)));
  }

  if (filters.occasion && filters.occasion.length > 0) {
    result = result.filter((p) => p.occasions?.some((o) => filters.occasion!.includes(o)));
  }

  if (filters.style && filters.style.length > 0) {
    result = result.filter((p) => p.styles?.some((s) => filters.style!.includes(s)));
  }

  if (filters.availability === "in-stock") {
    // Placeholder products default to in-stock unless explicitly marked
    // false — see the `inStock` note in types/product.ts.
    result = result.filter((p) => p.inStock !== false);
  }

  if (filters.minPrice !== undefined) {
    result = result.filter((p) => p.price >= filters.minPrice!);
  }
  if (filters.maxPrice !== undefined) {
    result = result.filter((p) => p.price <= filters.maxPrice!);
  }

  switch (filters.sort) {
    case "price-asc":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      result.sort((a, b) => b.price - a.price);
      break;
    case "newest":
      // Placeholder data has no createdAt field yet — Phase 4's real API
      // will sort by that. Until then this approximates "newest" using
      // the New Arrival badge.
      result.sort(
        (a, b) => Number(b.badges?.includes("New Arrival")) - Number(a.badges?.includes("New Arrival"))
      );
      break;
    default:
      break; // "featured" = catalogue order, no re-sort
  }

  return result;
}

export const FILTER_OPTIONS = {
  colours: ["Gold", "Silver", "Rose Gold", "Green", "Red", "Blue", "Black", "Pink", "Multicolour", "Pearl White"],
  occasions: ["Daily Wear", "Festive", "Wedding", "Party", "Casual", "Gifting"],
  styles: ["Minimal", "Traditional", "Contemporary", "Statement"],
  categories: ["earrings", "rings", "necklaces", "bracelets", "bangles", "chains"],
};