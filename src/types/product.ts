export type ProductCategory =
  | "earrings"
  | "rings"
  | "necklaces"
  | "bracelets"
  | "bangles"
  | "chains";

export type ProductBadge =
  | "New Arrival"
  | "Bestseller"
  | "Handcrafted"
  | "Limited Edition"
  | "Trending";

export interface ProductVariantOption {
  label: string;
  // UI preview only — the backend always recalculates the real price at
  // checkout (blueprint §7, §19 rule 2). Never trust this for payment.
  priceDelta?: number;
}

export interface ProductVariantGroup {
  name: string; // e.g. "Size", "Metal"
  options: ProductVariantOption[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  compareAtPrice?: number;
  category: ProductCategory;
  badges?: ProductBadge[];
  imageLabel: string;

  description?: string;
  images?: string[];
  variants?: ProductVariantGroup[];

  colours?: string[];
  styles?: ("Minimal" | "Traditional" | "Contemporary" | "Statement")[];
  occasions?: ("Daily Wear" | "Festive" | "Wedding" | "Party" | "Casual" | "Gifting")[];

  // Undefined/true = in stock. Only set to false to mark something sold
  // out — Phase 4 replaces this with a real stock quantity from MongoDB.
  inStock?: boolean;
}