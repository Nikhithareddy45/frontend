import ProductGrid from "./ProductGrid";
import type { Product } from "@/types/product";

export default function RelatedProducts({
  products,
  excludeSlug,
}: {
  products: Product[];
  excludeSlug: string;
}) {
  const related = products.filter((p) => p.slug !== excludeSlug).slice(0, 4);
  if (related.length === 0) return null;

  return <ProductGrid products={related} />;
}
