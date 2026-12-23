"use client";

import { useState } from "react";
import ProductGrid from "./ProductGrid";
import type { Product } from "@/types/product";

const PAGE_SIZE = 8;

// Pass a `key` prop from the parent page (e.g. key={JSON.stringify(searchParams)})
// so this remounts — and resets back to one page — whenever filters change.
export default function ProductGridWithLoadMore({ products }: { products: Product[] }) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const visibleProducts = products.slice(0, visibleCount);
  const hasMore = visibleCount < products.length;

  return (
    <div>
      <ProductGrid products={visibleProducts} />
      {hasMore && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            className="rounded-full border border-(--color-accent) px-6 py-2.5 text-sm text-(--color-accent) transition hover:bg-(--color-accent) hover:text-(--color-bg)"
          >
            Load More ({products.length - visibleCount} remaining)
          </button>
        </div>
      )}
    </div>
  );
}